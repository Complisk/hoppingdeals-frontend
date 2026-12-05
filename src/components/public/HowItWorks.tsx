import type { LucideIcon } from "lucide-react";

export interface HowItWorksStep {
  icon: LucideIcon;
  title: string;
  text: string;
}

const HowItWorks = ({
  id,
  title,
  intro,
  steps,
  children,
}: {
  id: string;
  title: string;
  intro?: string;
  steps: HowItWorksStep[];
  children?: React.ReactNode;
}) => (
  <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24">
    <h2 id={`${id}-title`} className="flex items-center gap-3 text-2xl text-white sm:text-3xl">
      <span className="hd-sparkle" aria-hidden="true" />
      {title}
    </h2>
    {intro ? (
      <p className="mt-3 max-w-2xl leading-relaxed text-foreground/80">{intro}</p>
    ) : null}
    <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, index) => (
        <li key={step.title} className="hd-panel flex flex-col gap-4 p-6">
          <div className="flex items-center justify-between">
            <span className="hd-icon-tile">
              <step.icon className="h-5 w-5" />
            </span>
            <span className="font-display text-sm font-semibold text-gold">
              Step {index + 1}
            </span>
          </div>
          <div className="space-y-2">
            <h3 className="font-sans text-base font-semibold text-white">{step.title}</h3>
            <p className="text-sm leading-relaxed text-foreground/75">{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
    {children}
  </section>
);

export default HowItWorks;
