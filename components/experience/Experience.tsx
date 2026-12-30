import ReferenceCard from "./ReferenceCard";
import Timeline from "./Timeline";

import { EXPERIENCE, REFERENCES } from "@/data/experience";

const Experience = () => {
  return (
    <section id="experience" className="pt-20 md:pt-32">
      <Timeline data={EXPERIENCE} />
      <div className="bg-card mt-20 py-20 md:mt-32 md:py-28">
        <div className="container-page">
          {REFERENCES.map((item) => (
            <ReferenceCard key={item.name} data={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
