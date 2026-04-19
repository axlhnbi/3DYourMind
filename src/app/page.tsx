import Link from 'next/link';
import ModelPreview from '@/components/three/ModelPreview';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-cyan-500/30">
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="text-2xl font-bold tracking-tighter bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          3DYourMind
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-slate-400">
          <Link href="#features" className="hover:text-white transition">Features</Link>
          <Link href="#pricing" className="hover:text-white transition">Pricing</Link>
          <Link href="/showcase" className="hover:text-white transition">Showcase</Link>
        </div>
        <Link 
          href="/dashboard" 
          className="bg-white text-black px-5 py-2 rounded-full text-sm font-semibold hover:bg-slate-200 transition"
        >
          Get Started
        </Link>
      </nav>

      <main className="max-w-7xl mx-auto px-8 pt-20 pb-32 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-slate-800 bg-slate-900/50 text-xs font-medium text-cyan-400 mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
          </span>
          New: Generate 3D Buildings in 10 Seconds
        </div>
        
        <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-6 bg-gradient-to-b from-white to-slate-500 bg-clip-text text-transparent italic">
          Visualize Your Mind <br /> Into 3D Assets.
        </h1>
        
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          Transform text descriptions into high-quality <strong>.glb</strong> 3D models instantly with AI. Ready for Games, Web, and AR.
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          <button className="w-full md:w-auto px-8 py-4 bg-cyan-600 hover:bg-cyan-500 rounded-xl font-bold text-lg shadow-[0_0_20px_rgba(8,145,178,0.3)] transition-all">
            Start Free
          </button>
          <button className="w-full md:w-auto px-8 py-4 bg-slate-900 border border-slate-800 hover:bg-slate-800 rounded-xl font-bold text-lg transition-all">
            View 3D Demo
          </button>
        </div>

        <div className="mt-20 relative">
          <div className="absolute inset-0 bg-cyan-500/20 blur-[120px] rounded-full max-w-3xl mx-auto h-64 -z-10"></div>
          <div className="aspect-video max-w-5xl mx-auto bg-slate-900/80 border border-slate-800 rounded-2xl shadow-2xl flex items-center justify-center overflow-hidden">
             <div className="mt-20 relative">
          <div className="absolute inset-0 bg-cyan-500/20 blur-[120px] rounded-full max-w-3xl mx-auto h-64 -z-10"></div>
          <div className="aspect-video max-w-5xl mx-auto bg-slate-900/80 border border-slate-800 rounded-2xl shadow-2xl flex items-center justify-center overflow-hidden">
             <ModelPreview modelUrl="/models/sample.glb" />
          </div>
        </div>
          </div>
        </div>
      </main>
    </div>
  );
}