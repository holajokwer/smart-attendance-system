import './globals.css';
import { ThemeProvider } from '@/components/ThemeToggle';

export const metadata = {
  title: 'Smart Attendance System — QR Code Based',
  description: 'A modern web-based attendance management system using QR codes. Teachers generate QR codes, students scan to mark attendance.',
  keywords: 'attendance, QR code, college, university, management system',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
