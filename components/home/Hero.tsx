import Link from "next/link";

import InspectedWord from "./InspectedWord";
import { Button } from "../ui/button";

import { HOME } from "@/data/home";

const Hero = () => {
  return (
    <div className="container-page flex flex-1 flex-col justify-center pt-28 pb-16">
      <h1 className="display text-[clamp(2.05rem,7.6vw,6.25rem)] leading-[1.12]">
        {HOME.title.part1}
        <br />
        <InspectedWord words={HOME.title.words} />
        <br />
        <span className="mt-[max(0.35em,1.6rem)] inline-block">{HOME.title.part2}</span>
      </h1>

      <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-12 md:items-end">
        <div className="space-y-3 md:col-span-8">
          <p className="max-w-[62ch] text-lg leading-relaxed md:text-xl">
            {HOME.description1.trim()}
          </p>
          <p className="text-muted-foreground max-w-[62ch] leading-relaxed md:text-lg">
            {HOME.description2}
          </p>
        </div>
        <div className="md:col-span-4 md:justify-self-end">
          <Button asChild className="h-12 px-6 text-base">
            <Link href="#experience">{HOME.cta}</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
