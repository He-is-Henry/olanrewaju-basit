export function SectionHeading({ index, label, title }: { index: string; label: string; title: string }) {
  return (
    <>
      <div className="section-label"><span>{index}</span> {label}</div>
      <h2 className="section-title">{title}</h2>
    </>
  );
}