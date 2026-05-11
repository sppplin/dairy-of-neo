import Flipbook from "./components/Flipbook";
import { motion } from "motion/react";

export default function App() {
  return (
    <div className="min-h-screen bg-[#0a0502] text-white selection:bg-orange-500/30 overflow-hidden relative font-sans">
      {/* Background Atmosphere */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-orange-950/20 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-amber-950/20 blur-[120px] rounded-full animate-pulse [animation-delay:2s]" />
      </div>

      {/* Main Content */}
      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen py-12">
        <Flipbook />

        <footer className="mt-auto py-8 text-[10px] tracking-widest text-white/20 uppercase font-mono">
          &copy; 2026 Folio Experience &bull; All Rights Reserved
        </footer>
      </main>
    </div>
  );
}

