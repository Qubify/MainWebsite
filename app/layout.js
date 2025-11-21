import Footer from '@/components/main/Footer';
import './globals.css';
import { Navbar } from '@/components/main/Navbar';
import { Toaster } from 'sonner';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from "@vercel/speed-insights/next"

export const metadata = {
  title: 'Qubify',
  description: 'Qubify — web and digital solutions that accelerate business growth',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Toaster richColors />

        <Navbar />
        {children}
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
