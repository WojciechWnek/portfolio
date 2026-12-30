type ReferenceCardProps = {
  name: string;
  role: string;
  company: string;
  image: string;
  references: string;
};

const ReferenceCard = ({ data }: { data: ReferenceCardProps }) => {
  return (
    <figure className="grid gap-x-10 gap-y-8 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <h2 className="display text-section">Reference</h2>
        <figcaption className="mt-6 text-lg">
          <span className="block font-semibold">{data.name}</span>
          {data.role} at {data.company}
        </figcaption>
      </div>
      <blockquote className="max-w-[65ch] text-lg leading-relaxed whitespace-pre-line md:text-xl md:leading-relaxed lg:col-span-8">
        {data.references}
      </blockquote>
    </figure>
  );
};

export default ReferenceCard;
