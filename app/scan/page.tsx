import { Navbar } from "@/components/layout/Navbar";
import { MovieFooter } from "@/components/home/MovieFooter";
import ScanView from "@/components/scan/ScanView";



export default function ScanPage() {
  return (
    <main>
      <Navbar />
      <ScanView />
      <MovieFooter />
    </main>
  );
}