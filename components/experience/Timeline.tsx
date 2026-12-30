import Description from "./Description";
import Projects, { ProjectEntry } from "./Projects";

import { EXPERIENCE_TITLE } from "@/data/experience";

type TimelineEntry = {
  dates: string;
  company: string;
  role: string;
  description: string[];
  projects: ProjectEntry[];
};

const Timeline = ({ data }: { data: TimelineEntry[] }) => {
  return (
    <div className="container-page">
      <h2 className="display text-section">{EXPERIENCE_TITLE}</h2>
      <ol className="mt-14 space-y-20 md:mt-20 md:space-y-28">
        {data.map((item) => (
          <li key={item.dates} className="grid gap-x-10 gap-y-8 lg:grid-cols-12">
            <div className="self-start lg:sticky lg:top-24 lg:col-span-4">
              <h3 className="text-2xl leading-snug font-semibold">
                {item.role}
                <span className="text-muted-foreground block">{item.company}</span>
              </h3>
              <p className="text-primary mt-2 text-lg font-medium">{item.dates}</p>
            </div>
            <div className="lg:col-span-8">
              <Description descriptionList={item.description} />
              <Projects projects={item.projects} />
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default Timeline;
