import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Heading from "../../components/typography/Heading";
import Description from "../../components/typography/Description";

const HIGHLIGHTS = [
  "20 Mock Tests",
  "4 Skill Sections",
  "Instant Marksheets",
  "Answer Explanations",
];

const HeroCard = () => {
  return (
    <Card as="section" className="relative isolate overflow-hidden border-0 bg-linear-to-br from-brand-from via-brand-from to-brand-to px-5 pt-7 pb-8 text-white sm:px-8 sm:pb-12 sm:pt-12 lg:px-10 lg:pb-16 lg:pt-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-12 h-56 w-56 rounded-full bg-white/10 blur-2xl"
      />
      <div className="relative mx-auto ">
        <span className="inline-flex items-center gap-1.5 text-xs rounded-pill bg-white/15 px-3 py-1.5  font-medium tracking-wide text-white backdrop-blur sm:px-4">
          <Sparkles size={14} aria-hidden="true" /> JFT-Basic · A2 practice
        </span>
        <Heading as="h1" level="display" className="mt-5 text-3xl tracking-tight text-white sm:text-display">
          Pass your JFT-Basic with confidence
        </Heading>
        <Description className="mt-4 max-w-lg leading-relaxed text-white/85 md:text-body">
          Original timed mock tests with instant scoring, per-skill marksheets
          and answer explanations.
        </Description>

        <ul className="mt-4 grid grid-cols-1 gap-x-5 gap-y-2.5 text-small font-normal text-white/85 sm:grid-cols-2 lg:max-w-2xl">
          {HIGHLIGHTS.map((h) => (
            <li key={h} className="inline-flex items-center gap-1.5">
              <CheckCircle2 size={16} aria-hidden="true" /> {h}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button
            as={Link}
            to="/mock-tests"
            variant="white"
            className="px-6 hover:scale-101 sm:px-8"
          >
            Start a mock test <ArrowRight size={18} aria-hidden="true" />
          </Button>
          <Button
            as={Link}
            to="/practice"
            variant="secondary"
            className="border-white/30 bg-white/10 px-6 text-white backdrop-blur hover:bg-white/20 sm:px-8"
          >
            Explore practice
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default HeroCard;
