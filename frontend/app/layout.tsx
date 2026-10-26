import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'NIT Delhi Campus Weather Dashboard',
  description: 'Real-time campus weather telemetry for NIT Delhi.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body suppressHydrationWarning className="bg-slate-950 text-white antialiased">
        {children}
      </body>
    </html>
  );
}