import './globals.css';
import { Inter, Manrope } from 'next/font/google';
import { Toaster } from 'sonner';
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope' });
export const metadata = { title: 'KrishiHaat', description: 'From Our Fields to Your Home.' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${inter.variable} ${manrope.variable}`}><body>{children}<Toaster richColors /></body></html>;
}
