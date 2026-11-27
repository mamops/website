export function SectionLabel({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`text-sm font-medium tracking-wide text-navy uppercase ${className}`}
    >
      {children}
    </p>
  );
}