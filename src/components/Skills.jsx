const groups = [
  { title: "IT Support", level: "Practical labs", items: ["Windows 11 troubleshooting", "Application installation and configuration", "Windows services and Service Control", "Print Spooler troubleshooting", "PowerShell diagnostics", "User support and incident documentation"] },
  { title: "Linux", level: "Practical labs", items: ["Linux command line", "File and directory permissions", "Docker-based laboratory environments", "Service and log inspection"] },
  { title: "Networking", level: "Lab practice & foundations", items: ["IPv4 addressing", "Subnetting fundamentals", "VLANs", "DHCP", "SSH", "Cisco Packet Tracer", "Network troubleshooting fundamentals"] },
  { title: "Helpdesk", level: "Simulation practice", items: ["osTicket", "Incident lifecycle", "Ticket prioritization", "SLA concepts", "Internal notes and customer communication", "Incident documentation"] },
  { title: "Software Development", level: "Academic & project work", items: ["JavaScript", "React", "Python", "Java", "Django", "Spring Boot", "REST APIs", "PostgreSQL", "MySQL"] },
];
function Skills() {
  return <section id="skills" className="px-6 py-20 sm:py-24"><div className="mx-auto max-w-6xl">
    <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">Technical Skills</p><h2 className="mt-3 text-3xl font-bold sm:text-4xl">Tools and foundations I’m building</h2>
    <p className="mt-4 max-w-3xl leading-7 text-slate-400">Hands-on items come from personal and simulated lab work. Networking and software topics also include academic foundations; this is not a claim of advanced or production expertise.</p>
    <div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{groups.map((group) => <article key={group.title} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6"><div className="flex items-baseline justify-between gap-3"><h3 className="text-lg font-bold">{group.title}</h3><span className="text-xs text-cyan-300">{group.level}</span></div><ul className="mt-5 space-y-2.5">{group.items.map((item) => <li key={item} className="flex gap-2 text-sm leading-6 text-slate-400"><span className="text-cyan-400">›</span>{item}</li>)}</ul></article>)}</div>
  </div></section>;
}
export default Skills;
