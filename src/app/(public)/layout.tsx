import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Motion } from '@/components/motion';
export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return <Motion><Navbar /><main className="min-h-[70vh]">{children}</main><Footer /></Motion>;
}
