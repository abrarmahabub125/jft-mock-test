import { ClipboardList, LineChart, Timer, Trophy } from "lucide-react";

const STEPS = [
  {
    icon: ClipboardList,
    title: "Pick a mock test",
    desc: "20 original timed exams.",
  },
  {
    icon: Timer,
    title: "Take the exam",
    desc: "Live timer, flags and navigator.",
  },
  { icon: Trophy, title: "Get your marksheet", desc: "Scores per skill." },
  {
    icon: LineChart,
    title: "Track progress",
    desc: "Find and fix weak areas.",
  },
];

const HowItWorks = () => {
  return (
    <section aria-labelledby="how-h" className="bg-card rounded-2xl">
      <div className="py-4 md:py-6">
        <h2 id="how-h" className="text-lg font-bold sm:text-2xl">
          How it works
        </h2>
        <ol className="mt-5 grid gap-3 sm:mt-6 sm:grid-cols-2 sm:gap-4">
          {STEPS.map(({ icon: Icon, title, desc }, i) => (
            <li
              key={title}
              className="flex items-center gap-3 rounded-card border border-border bg-surface px-4 py-3.5 sm:px-5 sm:py-4"
            >
              <span
                className="grid h-10 w-10 shrink-0 place-items-center rounded-control bg-accent text-small font-bold text-accent-fg sm:h-11 sm:w-11"
                aria-hidden="true"
              >
                {i + 1}
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="text-small font-semibold sm:text-base">
                  {title}
                </h3>
                <p className="text-caption text-muted-fg">{desc}</p>
              </div>
              <Icon
                size={18}
                className="shrink-0 text-muted-fg"
                aria-hidden="true"
              />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default HowItWorks;
