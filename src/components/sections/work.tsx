import type { SVGProps } from "react";
import { Container } from "@/components/ui/container";

/**
 * Small abstract marks in the same thin-line language as the hero panel.
 * Not screenshots or product UI — these projects are studio concepts, and
 * the visuals are honest about that (docs/DESIGN_SYSTEM.md prefers
 * diagrams and abstract technical compositions over stock imagery).
 */
function markProps(props: SVGProps<SVGSVGElement>): SVGProps<SVGSVGElement> {
  return {
    viewBox: "0 0 200 80",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round",
    className: "h-12 w-auto text-ink/60",
    ...props,
  };
}

function LeakageMark() {
  return (
    <svg {...markProps({})} aria-hidden="true">
      <line x1="10" y1="64" x2="190" y2="64" />
      <line x1="30" y1="64" x2="30" y2="40" />
      <line x1="55" y1="64" x2="55" y2="28" />
      <line x1="80" y1="64" x2="80" y2="46" />
      <line x1="105" y1="64" x2="105" y2="20" />
      <line x1="130" y1="64" x2="130" y2="52" />
      <path d="M130 52 L156 70" strokeDasharray="2 3" />
      <circle cx="159" cy="72" r="2.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function WorkflowMark() {
  return (
    <svg {...markProps({})} aria-hidden="true">
      <rect x="14" y="30" width="28" height="20" rx="4" />
      <rect x="86" y="30" width="28" height="20" rx="4" />
      <rect x="158" y="30" width="28" height="20" rx="4" />
      <line x1="42" y1="40" x2="86" y2="40" />
      <line x1="114" y1="40" x2="158" y2="40" />
      <circle cx="64" cy="40" r="2" fill="currentColor" stroke="none" />
      <circle cx="136" cy="40" r="2" fill="currentColor" stroke="none" />
    </svg>
  );
}

function VisibilityMark() {
  return (
    <svg {...markProps({})} aria-hidden="true">
      <circle cx="100" cy="40" r="12" />
      <circle cx="100" cy="40" r="24" />
      <circle cx="100" cy="40" r="36" />
      <line x1="100" y1="40" x2="132" y2="16" />
      <circle cx="132" cy="16" r="2.5" fill="currentColor" stroke="none" />
      <circle cx="78" cy="59" r="2.5" fill="currentColor" stroke="none" />
      <circle cx="68" cy="29" r="2" fill="currentColor" stroke="none" />
    </svg>
  );
}

const projects = [
  {
    number: "01",
    title: "Financial Leakage Investigator",
    type: "AI / Business Intelligence",
    description:
      "A focused system for finding financial leakage hidden inside ordinary business data.",
    Mark: LeakageMark,
  },
  {
    number: "02",
    title: "Contractor Operations Platform",
    type: "AI / Workflow",
    description:
      "A purpose-built operating layer that turns scattered field information into actionable work.",
    Mark: WorkflowMark,
  },
  {
    number: "03",
    title: "AI Visibility Audit",
    type: "AI / Lead Generation",
    description:
      "A diagnostic experience that makes a business's visibility and trust signals immediately understandable.",
    Mark: VisibilityMark,
  },
];

export function Work() {
  return (
    <section id="work" className="border-t border-line py-24 lg:py-32">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
              Selected work
            </p>
            <h2 className="mt-5 text-5xl font-medium tracking-[-0.04em] sm:text-6xl">
              Built to solve.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-stone">
            Concepts built in-house to prove an idea works before we bring
            it to a client. No client work is shown here yet.
          </p>
        </div>
        <div className="mt-14 grid gap-px overflow-hidden rounded-[2rem] border border-line bg-line md:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.number}
              className="group flex min-h-[420px] flex-col bg-surface p-7 transition-colors hover:bg-surface-hover sm:p-9"
            >
              <div className="flex items-center justify-between text-xs text-stone">
                <span>{project.number}</span>
                <span>{project.type}</span>
              </div>
              <div className="mt-10 flex h-24 items-center rounded-xl border border-line/70 px-6">
                <project.Mark />
              </div>
              <div className="mt-10 flex-1">
                <h3 className="text-3xl font-medium tracking-tight">
                  {project.title}
                </h3>
                <p className="mt-5 text-sm leading-6 text-stone">
                  {project.description}
                </p>
              </div>
              <div className="mt-8">
                <span className="inline-flex rounded-full border border-line px-3 py-1 text-xs text-stone transition-colors group-hover:border-accent group-hover:text-accent">
                  Studio concept
                </span>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
