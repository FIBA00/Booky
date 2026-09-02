

export default function PageHeader ( { eyebrow, title, description, action } )
{
    return (
      <header className="mb-8 flex flex-col gap-5 border-b border-ink/10 pb-7 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          {eyebrow && (
            <p className="mb-2 text-[11px] font-extrabold uppercase tracking-[.18em] text-library">
              {eyebrow}
            </p>
          )}
          <h1 className="display text-4xl leading-[.95] text-ink sm:text-5xl">
            {title}
          </h1>
          {description && (
            <p className="mt-3 text-sm leading-6 text-ink/65 sm:text-base">
              {description}
            </p>
          )}
        </div>
        {action && <div>{action}</div>}
      </header>
    );
  }