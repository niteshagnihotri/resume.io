import { cn } from "@/utils/helper";

export default function PrimaryBtn({
  type = "button",
  isDisabled = false,
  value,
  onClick,
  variant = "outlined",
  className = "",
  iconSrc,
  iconClassName = "",
  loading = false,
  id,
}: {
  type?: "button" | "submit" | "reset";
  isDisabled?: boolean;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  value: string;
  variant?: "outlined" | "filled";
  className?: string;
  iconClassName?: string;
  iconSrc?: string;
  loading?: boolean;
  id?: string;
}) {
  return (
    <button
      type={type}
      id={id}
      onClick={onClick}
      disabled={isDisabled || loading}
      className={cn(
        "cursor-pointer hover:opacity-80 px-8 text-sm py-2 disabled:opacity-50 bg-gray-200 rounded-4xl shadow-sm",
        variant === "outlined" &&
          "border-2 border-primary-light text-black bg-white",
        variant === "filled" && "bg-primary border-primary text-white",
        loading && "animate-pulse",
        iconSrc && "flex items-center px-5 py-[10px] gap-2",
        className
      )}
    >
      {iconSrc && (
        <img
          src={iconSrc}
          className={cn(iconClassName)}
          alt="icon"
          width={16}
          height={16}
        />
      )}
      {value}
    </button>
  );
}
