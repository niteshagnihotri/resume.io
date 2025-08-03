import { cn } from "../../utils/helper";

export default function DivWrapper({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "py-6 sm:px-6 space-y-6 lg:max-w-5xl xl:max-w-7xl 2xl:max-w-8xl lg:mx-auto",
        className
      )}
    >
      {children}
    </div>
  );
}
