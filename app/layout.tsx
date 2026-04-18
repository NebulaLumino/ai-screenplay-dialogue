import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AI Screenplay Dialogue',
  description: 'Write authentic, tension-driven screenplay dialogue between two characters.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body>{children}</body>
    </html>
  );
}
