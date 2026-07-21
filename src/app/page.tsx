import MountainHeader from '@/components/waveHeader';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#18181b] text-[#faf9f6]">
      {/* Top Wave/Mountain SVG Header */}
      <MountainHeader />

      {/* Main Content Area */}
      <div className="max-w-5xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-mono text-[#f59e0b]">
          Daniel Lin
        </h1>
        <p className="mt-4 text-zinc-400">
          Mechatronics & AI Engineering @ Western University
        </p>
      </div>
    </main>
  );
}