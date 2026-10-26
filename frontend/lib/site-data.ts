import type { SensorNode } from './weather';

export const projectSupervisor = 'Dr. Shelly Sachdeva';
export const projectCredits = 'Built by Ashmit and Shahrukh';

export const sensorNodes: SensorNode[] = [
  { id: 'A', name: 'Node A', area: 'NIT Delhi Sensor', status: 'ACTIVE', temperature: 27.5, humidity: 65, aqi: 89, lat: 28.816236, lon: 77.132861 },
];

export const logoUrl = '/images/nit-delhi-logo.png';

export const quickLinks = [
  { label: 'Dashboard', href: '#dashboard' },
  { label: 'Campus Map', href: '#campus-map' },
  { label: 'Live Data', href: '#live-data' },
  { label: 'Historical Data', href: '#analytics' },
  { label: 'Network Status', href: '#network' },
  { label: 'Specifications', href: '#specifications' },
];

export const contact = {
  location: 'National Institute of Technology, Plot No. FA7, Zone P1, GT Karnal Road, Delhi-110036',
  address: 'National Institute of Technology, Plot No. FA7, Zone P1, GT Karnal Road, Delhi-110036',
  email: 'info@nitdelhi.ac.in',
  phone: '7827861761',
  linkedin: '',
  github: '',
};
