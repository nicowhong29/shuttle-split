export interface HighlightsProps {
  icon: React.ReactElement;
  title: string;
  description: string;
  leftInfo: string;
  rightInfo: string;
}

export default function Highlights({
  icon,
  title,
  description,
  leftInfo,
  rightInfo,
}: HighlightsProps) {
  return (
    <article className="bg-white rounded-xl drop-shadow flex flex-col">
      <div className="flex-1 grid grid-cols-[40px_1fr] items-start px-4 py-4 md:block md:px-0 md:py-0">
        <div className="md:px-6 md:pt-6 md:mb-2">
          <span className="h-10 w-10 rounded-xl bg-primary-light p-1 flex items-center justify-center">
            {icon}
          </span>
        </div>
        <div>
          <h3 className="text-base font-bold text-dark mb-1 md:px-6">
            {title}
          </h3>
          <p className="text-sm md:px-6 md:pb-4">{description}</p>
        </div>
      </div>
      <div className="hidden md:flex justify-between items-center py-2 px-6 bg-pale rounded-bl-xl rounded-br-xl">
        <span className="font-semibold text-xs">{leftInfo}</span>
        <span className="font-semibold text-xs">{rightInfo}</span>
      </div>
    </article>
  );
}
