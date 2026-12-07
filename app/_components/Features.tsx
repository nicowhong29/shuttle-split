export interface FeaturesProps {
  icon: React.ReactNode;
  text: string;
}

export default function Features({ icon, text }: FeaturesProps) {
  return (
    <div className="flex items-center px-3 py-2 bg-white drop-shadow-sm rounded-3xl">
      <span className="mr-1.5 flex shrink-0 items-center justify-center">
        {icon}
      </span>
      <span className="font-bold text-sm">{text}</span>
    </div>
  );
}
