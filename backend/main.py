from __future__ import annotations

import asyncio
from datetime import datetime
from typing import Any, Optional

from fastapi import Depends, FastAPI, HTTPException, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from sqlalchemy import Column, DateTime, Float, Integer, create_engine, desc
from sqlalchemy.orm import Session, declarative_base, sessionmaker

DATABASE_URL = 'sqlite:///./weather_iot.db'

engine = create_engine(
    DATABASE_URL,
    connect_args={'check_same_thread': False},
)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


class WeatherData(Base):
    __tablename__ = 'weather_data'

    id = Column(Integer, primary_key=True, index=True)
    timestamp = Column(DateTime, default=datetime.utcnow, nullable=False, index=True)
    temperature = Column(Float, nullable=False)
    humidity = Column(Float, nullable=False)
    wind_speed = Column(Float, nullable=False)
    aqi = Column(Integer, nullable=False)


class WeatherIngest(BaseModel):
    temperature: float = Field(..., description='Ambient temperature in Celsius')
    humidity: float = Field(..., description='Relative humidity percentage')
    wind_speed: float = Field(..., description='Wind speed in m/s')
    aqi: int = Field(..., description='Air quality index')
    timestamp: Optional[datetime] = None


class WeatherRead(BaseModel):
    class Config:
        orm_mode = True

    id: int
    timestamp: datetime
    temperature: float
    humidity: float
    wind_speed: float
    aqi: int


class WeatherWebSocketManager:
    def __init__(self) -> None:
        self._connections: set[WebSocket] = set()
        self._lock = asyncio.Lock()

    async def connect(self, websocket: WebSocket) -> None:
        await websocket.accept()
        async with self._lock:
            self._connections.add(websocket)

    async def disconnect(self, websocket: WebSocket) -> None:
        async with self._lock:
            self._connections.discard(websocket)

    async def broadcast(self, payload: dict[str, Any]) -> None:
        async with self._lock:
            sockets = list(self._connections)

        for websocket in sockets:
            try:
                await websocket.send_json(payload)
            except Exception:
                await self.disconnect(websocket)


manager = WeatherWebSocketManager()

app = FastAPI(title='NIT Delhi Campus Weather API', version='1.0.0')

app.add_middleware(
    CORSMiddleware,
    allow_origins=['*'],
    allow_credentials=False,
    allow_methods=['*'],
    allow_headers=['*'],
)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@app.on_event('startup')
def on_startup() -> None:
    Base.metadata.create_all(bind=engine)


def serialize_record(record: WeatherData) -> dict[str, Any]:
    return {
        'id': record.id,
        'timestamp': record.timestamp.isoformat(),
        'temperature': record.temperature,
        'humidity': record.humidity,
        'wind_speed': record.wind_speed,
        'aqi': record.aqi,
    }


def to_read_model(record: WeatherData) -> WeatherRead:
    return WeatherRead(
        id=record.id,
        timestamp=record.timestamp,
        temperature=record.temperature,
        humidity=record.humidity,
        wind_speed=record.wind_speed,
        aqi=record.aqi,
    )


@app.get('/api/health')
def health() -> dict[str, str]:
    return {'status': 'ok'}


@app.post('/api/iot/ingest', response_model=WeatherRead)
async def ingest_weather(payload: WeatherIngest, db: Session = Depends(get_db)) -> WeatherRead:
    record = WeatherData(
        timestamp=payload.timestamp or datetime.utcnow(),
        temperature=payload.temperature,
        humidity=payload.humidity,
        wind_speed=payload.wind_speed,
        aqi=payload.aqi,
    )

    db.add(record)
    db.commit()
    db.refresh(record)

    await manager.broadcast({'type': 'weather_update', **serialize_record(record)})
    return to_read_model(record)


@app.get('/api/weather/history', response_model=list[WeatherRead])
def weather_history(limit: int = 100, db: Session = Depends(get_db)) -> list[WeatherRead]:
    if limit <= 0:
        raise HTTPException(status_code=400, detail='limit must be greater than zero')

    query = (
        db.query(WeatherData)
        .order_by(desc(WeatherData.timestamp))
        .limit(min(limit, 500))
        .all()
    )

    return [to_read_model(item) for item in reversed(query)]


@app.websocket('/ws/weather')
async def weather_stream(websocket: WebSocket) -> None:
    await manager.connect(websocket)
    db = SessionLocal()
    try:
        latest = db.query(WeatherData).order_by(desc(WeatherData.timestamp)).first()
        if latest is not None:
            await websocket.send_json({'type': 'snapshot', **serialize_record(latest)})

        while True:
            try:
                await websocket.receive_text()
            except WebSocketDisconnect:
                break
            except Exception:
                break
    finally:
        db.close()
        await manager.disconnect(websocket)