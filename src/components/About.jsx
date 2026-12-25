function About() {
  return (
    <section id="about" className="border-y border-white/5 bg-slate-900/50 px-6 py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[0.7fr_1.3fr]">
        <div><p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">About Me</p><h2 className="mt-3 text-3xl font-bold sm:text-4xl">Practical support. Clear communication.</h2></div>
        <div className="space-y-5 text-lg leading-8 text-slate-400">
          <p>I’m studying for a Bachelor of Science in Computer Engineering at the University of Rwanda (expected 2028). My primary direction is IT infrastructure and user support, with networking as a secondary focus and software development as an additional strength.</p>
          <p>Through the BrightPath Solutions simulated IT support environment, I practise helpdesk workflows and technical documentation. My labs include Windows 11 and PowerShell troubleshooting, Linux administration, osTicket ticket handling, and networking practice in Cisco Packet Tracer.</p>
          <p>My software development background helps me understand applications and APIs as I investigate issues. I value structured problem-solving, thoughtful user communication, clear incident notes and continuous learning.</p>
          <p className="text-sm text-slate-500">My support examples are laboratory simulations and academic practice, not production employment.</p>
        </div>
      </div>
    </section>
  );
}
export default About;
