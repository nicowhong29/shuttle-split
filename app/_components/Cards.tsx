interface CardsProps {
  title: string;
  icon: React.ReactElement;
  smallIcon: React.ReactElement;
  info: string;
  secondaryInfo?: string;
  smallInfo: string;
}

export default function Cards({
  title,
  icon,
  smallIcon,
  info,
  secondaryInfo,
  smallInfo,
}: CardsProps) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-pale-dark bg-white shadow-sm">
      <div className="flex flex-1 items-start p-5 md:p-6">
        <div className="flex flex-col flex-1">
          <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.08em] text-primary-gray">
            {title.toLocaleUpperCase()}
          </h3>
          <div className="flex min-w-0 flex-col items-start">
            <span className="break-words text-3xl font-bold tabular-nums text-dark md:text-4xl lg:text-5xl">
              {info}
            </span>
            <span className="mt-1 text-sm font-semibold text-primary-dark md:text-base">
              {secondaryInfo}
            </span>
          </div>
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-light text-primary-dark">
          {icon}
        </div>
      </div>
      <div className="flex items-center gap-2 border-t border-pale-dark bg-pale px-5 py-3 md:px-6">
        <span className="text-primary-dark">{smallIcon}</span>
        <span className="text-sm font-semibold text-dark">{smallInfo}</span>
      </div>
    </article>
  );
}
