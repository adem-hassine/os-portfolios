interface SectionHeadingProps {
  title: string;
  dark: boolean;
}

export function SectionHeading({ title, dark }: SectionHeadingProps) {
  return (
    <>
      <h2 className={`text-xl font-bold ${dark ? 'text-gray-100' : 'text-gray-900'}`}>{title}</h2>
      <div className="mt-1 h-1 w-10 rounded-full bg-orange-500" />
    </>
  );
}

export default SectionHeading;
