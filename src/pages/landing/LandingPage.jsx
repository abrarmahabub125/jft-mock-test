import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import HeroCard from "./HeroCard";
import SkillsCards from "./SkillsCards";
import HowItWorks from "./HowItWorks";
import Card from "../../components/ui/Card";
import Heading from "../../components/typography/Heading";
import Description from "../../components/typography/Description";
import Button from "../../components/ui/Button";

export default function LandingPage() {
  return (
    <div className="mx-auto w-full max-w-6xl">
      <HeroCard />
      <SkillsCards />
      <HowItWorks />

      {/* CTA */}
      <section className="py-4 md:py-14 lg:py-16">
        <Card className="border-0 bg-linear-to-br from-brand-from to-brand-to p-5 text-white shadow-md">
          <Heading as="h2" level="section" className="text-xl text-white sm:text-2xl">Ready to begin?</Heading>
          <Description className="mt-2 text-white/85">
            Jump straight into Mock Test 01 — it takes 60 minutes.
          </Description>
          <Button
            as={Link}
            to="/mock-tests/jft-mock-01"
            variant="white"
            className="mt-5 hover:scale-101"
          >
            Start Mock Test 01 <ArrowRight size={17} aria-hidden="true" />
          </Button>
        </Card>
      </section>
    </div>
  );
}
