import Link from "next/link";

import { MAIN_SKILL, OTHER_SKILLS, SKILLS_TITLE } from "@/data/about";

const Technologies = ({ items, className }: { items: string[]; className?: string }) => (
  <ul className={className}>
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

const Stack = () => {
  return (
    <div className="mt-20 md:mt-28">
      <h2 className="text-primary text-xl font-semibold">{SKILLS_TITLE}</h2>

      <div className="mt-6 grid gap-x-10 gap-y-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <h3 className="display text-[clamp(2.25rem,6vw,5rem)] leading-[1.05]">
            {MAIN_SKILL.title}
          </h3>
          <p className="mt-6 max-w-[50ch] text-xl leading-relaxed md:text-2xl md:leading-relaxed">
            {MAIN_SKILL.description}
          </p>
          <Link
            href={MAIN_SKILL.proof.link}
            className="text-primary mt-4 inline-block py-2 text-lg font-medium underline underline-offset-4 hover:no-underline"
          >
            {MAIN_SKILL.proof.label}
          </Link>
        </div>
        <Technologies
          items={MAIN_SKILL.technologies}
          className="flex flex-wrap gap-x-6 gap-y-1 text-xl font-semibold md:text-2xl lg:col-span-4 lg:block lg:space-y-1"
        />
      </div>

      <div className="mt-16 grid gap-x-10 gap-y-12 border-t pt-12 md:mt-20 md:grid-cols-2">
        {OTHER_SKILLS.map(({ title, description, technologies }) => (
          <div key={title}>
            <h3 className="display text-2xl md:text-3xl">{title}</h3>
            <p className="mt-4 max-w-[50ch] text-lg leading-relaxed">{description}</p>
            <Technologies
              items={technologies}
              className="text-muted-foreground mt-4 flex flex-wrap gap-x-5 gap-y-1 font-medium"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Stack;
