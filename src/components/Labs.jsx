const labs = [
  ["Windows service management", "Inspected Windows services and exercised service control during support troubleshooting."],
  ["Print Spooler troubleshooting", "Checked the spool service and local spool folder, restarted the service and verified Microsoft Print to PDF; no physical office printer test is claimed."],
  ["Linux permissions", "Practised command-line file and directory permission checks in a Linux lab."],
  ["Docker lab environments", "Used container-based environments to run and inspect services in a repeatable practice setup."],
  ["Mail authentication troubleshooting", "Followed a simulated Roundcube and Dovecot login failure through authentication logs and validation."],
  ["PowerShell diagnostics", "Used PowerShell as part of Windows troubleshooting and service inspection."],
  ["Cisco Packet Tracer networking", "Practised VLANs, addressing, DHCP, SSH management and network troubleshooting fundamentals."],
];
function Labs() {
  return <section id="labs" className="px-6 py-20 sm:py-24"><div className="mx-auto max-w-6xl"><p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">Practice and evidence</p><h2 className="mt-3 text-3xl font-bold sm:text-4xl">IT Support &amp; Systems Administration Labs</h2><p className="mt-4 max-w-3xl leading-7 text-slate-400">Hands-on exercises in personal and simulated environments, with outcomes documented where available.</p><div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{labs.map(([title, detail]) => <article key={title} className="rounded-xl border border-slate-800 bg-slate-900/60 p-5"><h3 className="font-semibold text-slate-100">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-400">{detail}</p></article>)}</div><a href="https://github.com/nsgilbert23/it-support-ticketing" target="_blank" rel="noreferrer" className="mt-6 inline-flex text-sm font-semibold text-cyan-300 underline underline-offset-4">Browse lab incident documentation ↗</a></div></section>;
}
export default Labs;
