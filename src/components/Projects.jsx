import parkingDashboard from "../assets/parking-dashboard.png";
import parkingVehicles from "../assets/parking-vehicles.png";

const incidents = [
  {
    id: "BP-026",
    title: "Network Share Access Issue",
    detail:
      "Investigated access to a shared Finance folder and documented the SMB connectivity issue and recovery steps.",
  },
  {
    id: "BP-027",
    title: "Printer Troubleshooting",
    detail:
      "Inspected Windows Print Spooler and its spool directory, performed a local cleanup and service restart, then verified Microsoft Print to PDF. The actual office printer was not tested.",
  },
  {
    id: "BP-028",
    title: "Company Email Authentication Failure",
    detail:
      "Reproduced a failed Roundcube login, inspected Dovecot authentication logs, identified a password mismatch, reset the simulated mailbox password, and verified Inbox access.",
  },
];

const softwareProjects = [
  {
    title: "Smart Urban Parking Assistance System",
    description:
      "A full-stack web application designed to help users manage vehicles and interact with an urban parking system. The application includes authentication, a user dashboard, vehicle management, parking zones, and parking sessions.",
    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Django",
      "Django REST Framework",
      "PostgreSQL",
    ],
    images: [parkingDashboard, parkingVehicles],
    github:
      "https://github.com/nsgilbert23/smart-urban-parking-assistance-system",
  },
  {
    title: "Smart Livestock Marketplace & Monitoring System",
    description:
      "A web application for livestock marketplace and monitoring functionality. I contributed to the frontend development using React and JavaScript, focusing on responsive and user-friendly interfaces.",
    technologies: ["React", "JavaScript", "HTML", "CSS"],
    images: [],
    github: "https://github.com/hubertnshuti/livestock-marketplace",
  },
  {
    title: "SyncSphere",
    description:
      "Contributed to the Spring backend package and SockJS/STOMP real-time messaging.",
    technologies: ["Spring Boot", "SockJS", "STOMP"],
    images: [],
    github: "https://github.com/BelyseU/SyncSphere",
  },
];

const brightPathTechnologies = [
  "osTicket",
  "Windows 11",
  "Kali Linux",
  "Docker",
  "PowerShell",
  "Bash",
  "Roundcube",
  "Dovecot",
];

const networkUrl =
  "https://github.com/nsgilbert23/nsgilbert23-small-business-network-architecture";

function Projects() {
  return (
    <section
      id="projects"
      className="border-y border-white/5 bg-slate-900/40 px-6 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
          Selected Work
        </p>
        <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
          Projects and practical evidence
        </h2>
        <p className="mt-4 max-w-3xl leading-7 text-slate-400">
          My lead project shows how I approach support incidents in a simulated
          enterprise environment. Software projects show additional engineering
          skills.
        </p>

        <article className="mt-9 overflow-hidden rounded-3xl border border-cyan-400/30 bg-gradient-to-br from-cyan-950/50 via-slate-900 to-slate-900 shadow-xl shadow-cyan-950/20">
          <div className="p-6 sm:p-9">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                Featured · Simulated environment
              </span>
              <a
                href="https://github.com/nsgilbert23/it-support-ticketing"
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-slate-600 px-4 py-2 text-sm font-semibold text-slate-200 hover:border-cyan-400 hover:text-cyan-300"
              >
                Project repository ↗
              </a>
            </div>

            <h3 className="mt-5 text-2xl font-bold sm:text-3xl">
              BrightPath Solutions Ltd. — IT Support &amp; Helpdesk Simulation
            </h3>
            <p className="mt-4 max-w-4xl leading-7 text-slate-300">
              A practical simulated enterprise IT support environment developed
              to practise helpdesk operations, incident management, Windows and
              Linux troubleshooting, authentication investigation and technical
              documentation.
            </p>
            <p className="mt-4 text-sm font-medium text-slate-400">
              What I personally practised: reproducing issues, inspecting
              relevant services and logs, applying scoped troubleshooting steps,
              verifying outcomes and documenting incidents.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {brightPathTechnologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-full bg-slate-800 px-3 py-1.5 text-xs text-cyan-200"
                >
                  {technology}
                </span>
              ))}
            </div>

            <div className="mt-8 grid gap-4 lg:grid-cols-3">
              {incidents.map((incident) => (
                <div
                  key={incident.id}
                  className="rounded-xl border border-slate-700 bg-slate-950/70 p-5"
                >
                  <p className="text-xs font-bold tracking-widest text-cyan-400">
                    {incident.id}
                  </p>
                  <h4 className="mt-2 font-semibold text-white">
                    {incident.title}
                  </h4>
                  <p className="mt-3 text-sm leading-6 text-slate-400">
                    {incident.detail}
                  </p>
                  <a
                    className="mt-4 inline-flex text-sm font-semibold text-cyan-300 underline decoration-cyan-400/40 underline-offset-4 hover:text-cyan-200"
                    href={`https://github.com/nsgilbert23/it-support-ticketing/blob/main/tickets/${incident.id}.md`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Read incident notes ↗
                  </a>
                </div>
              ))}
            </div>
          </div>
        </article>

        <article className="mt-6 rounded-2xl border border-slate-800 bg-slate-950/70 p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                Networking project
              </p>
              <h3 className="mt-2 text-xl font-bold">
                Small Business Network Architecture
              </h3>
            </div>
            <a
              href={networkUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-300 hover:border-cyan-400 hover:text-cyan-300"
            >
              View repository ↗
            </a>
          </div>
          <p className="mt-3 max-w-4xl leading-7 text-slate-400">
            A Packet Tracer design demonstrating VLAN segmentation,
            router-on-a-stick inter-VLAN routing, DHCP, SSH management, port
            security and DHCP snooping. The lab demonstrates how segmentation,
            controlled management access and Layer 2 protections fit into a
            small business network, with accompanying design documentation.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {[
              "VLANs",
              "Router-on-a-stick",
              "DHCP",
              "SSH",
              "Port security",
              "DHCP snooping",
              "Network documentation",
            ].map((item) => (
              <span
                key={item}
                className="rounded-full bg-slate-800 px-3 py-1.5 text-xs text-cyan-200"
              >
                {item}
              </span>
            ))}
          </div>
        </article>

        <div className="mt-14">
          <h3 className="text-2xl font-bold">Software projects</h3>
          <div className="mt-5 grid gap-5 lg:grid-cols-3">
            {softwareProjects.map((project) => (
              <article
                key={project.title}
                className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/70"
              >
                {project.images.length > 0 && (
                  <div className="grid grid-cols-2 gap-2 p-3">
                    {project.images.map((image, index) => (
                      <img
                        key={image}
                        src={image}
                        alt={`${project.title} interface screenshot ${index + 1}`}
                        className="h-32 w-full rounded-lg object-cover"
                      />
                    ))}
                  </div>
                )}
                <div className="p-5">
                  <h4 className="text-lg font-bold">{project.title}</h4>
                  <p className="mt-3 text-sm leading-6 text-slate-400">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full bg-slate-800 px-2.5 py-1 text-xs text-slate-300"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-block text-sm font-semibold text-cyan-300 hover:text-cyan-200"
                  >
                    GitHub ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;