"use client";

const Hero = () => {
  return (
    <section className="relative w-full py-20 flex items-center justify-center overflow-hidden">
      {/* Subtle gradient background — no Three.js, no heavy JS */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0b132b] via-[#0B0D19] to-[#0b132b]" />
      <div className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: "radial-gradient(circle at 20% 50%, #d68c45 0%, transparent 50%), radial-gradient(circle at 80% 20%, #f60100 0%, transparent 40%)",
        }}
      />
      <div className="relative z-10 text-center px-5">
        <p className="text-[#d68c45] text-sm font-bold uppercase tracking-widest mb-3">My Work</p>
        <h1 className="text-5xl sm:text-7xl font-black text-white">Projects.</h1>
        <p className="mt-4 text-white/50 text-lg max-w-lg mx-auto">
          Real-world work across React.js, GoHighLevel, WordPress and more.
        </p>
      </div>
    </section>
  );
};

export default Hero;
