import Stack from "./Stack";

import { ABOUT } from "@/data/about";

const AboutAndStack = () => {
  return (
    <section id="about" className="bg-card py-20 md:py-32">
      <div className="container-page">
        <div className="grid gap-x-10 gap-y-8 lg:grid-cols-12">
          <h2 className="display text-section lg:col-span-4">{ABOUT.title}</h2>
          <div className="max-w-[62ch] space-y-6 text-xl leading-relaxed md:text-2xl md:leading-relaxed lg:col-span-8">
            {ABOUT.description.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        </div>
        <Stack />
      </div>
    </section>
  );
};

export default AboutAndStack;
