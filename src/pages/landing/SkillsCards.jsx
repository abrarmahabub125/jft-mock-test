import { BookOpen, Headphones, Languages, ScrollText } from "lucide-react";
import { Link } from "react-router-dom";
import { skill } from "../../utils/skillMeta";

const SKILL_CARDS = [
  {
    id: "script-vocabulary",
    icon: Languages,
    desc: "Hiragana, katakana and everyday words.",
  },
  {
    id: "conversation-expression",
    icon: BookOpen,
    desc: "Greetings, requests and daily phrases.",
  },
  {
    id: "listening",
    icon: Headphones,
    desc: "Dialogs and announcements.",
  },
  {
    id: "reading",
    icon: ScrollText,
    desc: "Notices, messages and short passages.",
  },
];

const SkillsCards = () => {
  return (
    <section aria-labelledby="skills-h" className="my-8">
      <div className="flex items-end justify-between gap-3">
        <h2 id="skills-h" className="text-xl font-bold md:text-2xl">
          What you&apos;ll practice
        </h2>
        <Link
          to="/practice"
          className="text-caption font-semibold text-primary"
        >
          All skills
        </Link>
      </div>
      <ul className="mt-5 grid grid-cols-1 gap-3 sm:mt-6 sm:gap-4 md:grid-cols-2 lg:grid-cols-4">
        {SKILL_CARDS.map(({ id, icon: Icon, desc }) => {
          const s = skill(id);
          return (
            <li key={id}>
              <Link
                to={`/practice/${id}`}
                className="group flex h-full flex-col rounded-card border border-border bg-card p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98] sm:p-5"
              >
                <span
                  className={`grid h-11 w-11 place-items-center rounded-control transition-transform duration-150 group-hover:scale-105 sm:h-12 sm:w-12 ${s.soft}`}
                >
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-base font-bold leading-snug sm:text-base">
                  {s.label}
                </h3>
                <p className="mt-1 text-sm font-normal leading-relaxed text-muted-fg">
                  {desc}
                </p>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default SkillsCards;
