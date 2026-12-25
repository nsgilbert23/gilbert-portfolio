import nsg from "../assets/IMG-20241021-WA0002.jpg";

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden px-6 pb-24 pt-32 sm:pt-40">
      <div className="pointer-events-none absolute -right-32 top-16 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1.25fr_0.75fr] md:items-center">
        <div className="animate-fade-up">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-cyan-400">Computer Engineering · University of Rwanda</p>
          <h1 className="text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">Gilbert<br /><span className="text-cyan-400">Nsengimana</span></h1>
          <p className="mt-5 text-xl font-semibold text-slate-200">IT Support | Help Desk | Systems Administration</p>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-400">Computer Engineering student at the University of Rwanda, building practical experience in IT support, Windows and Linux troubleshooting, system administration and computer networking.</p>
          <p className="mt-3 max-w-2xl leading-7 text-slate-400">I enjoy diagnosing technical problems, supporting users and turning technical knowledge into practical solutions.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="rounded-lg bg-cyan-500 px-5 py-3 font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-cyan-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300">View My Work</a>
            <a href="/CV_Gilbert_Nsengimana.pdf" download="Gilbert_Nsengimana_CV.pdf" className="rounded-lg border border-slate-700 px-5 py-3 font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300">Download CV</a>
            <a href="#contact" className="rounded-lg border border-slate-700 px-5 py-3 font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300">Contact Me</a>
          </div>
          <p className="mt-7 inline-flex items-center gap-2 text-sm text-slate-300"><span className="h-2 w-2 rounded-full bg-emerald-400" />Open to local and remote entry-level roles, internships and industrial attachment in Rwanda and internationally.</p>
        </div>
        <div className="flex justify-center md:justify-end"><div className="rounded-[2rem] border border-cyan-400/20 bg-gradient-to-br from-cyan-400/15 to-slate-900 p-3 shadow-2xl shadow-cyan-950/40"><img src={nsg} alt="Gilbert Nsengimana, Computer Engineering student" className="h-72 w-72 rounded-[1.5rem] object-cover sm:h-80 sm:w-80" /></div></div>
      </div>
    </section>
  );
}
export default Hero;
