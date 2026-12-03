import Link from "next/link";
export function SectionHeading({
  label,
  title,
  description,
  href,
  link,
}: {
  label: string;
  title: string;
  description?: string;
  href?: string;
  link?: string;
}) {
  return (
    <header className="section-heading">
      <p className="eyebrow">{label}</p>
      <div>
        <h2>{title}</h2>
        {href && (
          <Link className="text-link" href={href}>
            {link}
          </Link>
        )}
      </div>
      {description && <p className="section-description">{description}</p>}
    </header>
  );
}
