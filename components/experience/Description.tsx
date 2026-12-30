export type DescriptionEntry = {
  descriptionList: string[];
};

const Description = ({ descriptionList }: DescriptionEntry) => {
  return (
    <ul className="marker:text-primary max-w-[68ch] list-disc space-y-3 pl-5 text-lg leading-relaxed">
      {descriptionList.map((item) => (
        <li key={item}>{item.trim()}</li>
      ))}
    </ul>
  );
};

export default Description;
