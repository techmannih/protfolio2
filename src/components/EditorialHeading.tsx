import type { ReactNode } from "react";
export function EditorialHeading({
  number,
  title,
  id,
  description,
  action,
}: {
  number: string;
  title: string;
  id: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex items-baseline gap-4">
        <span className="type-numeral shrink-0 text-[1.6rem] text-accent">
          {number}
        </span>
        <div className="min-w-0">
          <h2
            id={id}
            className="font-display text-[1.875rem] font-bold tracking-tight md:text-[2.5rem]"
          >
            {title}
          </h2>
          {description && (
            <p className="mt-3 max-w-prose text-sm text-muted-foreground">
              {description}
            </p>
          )}
        </div>
      </div>
      {action}
    </div>
  );
}
