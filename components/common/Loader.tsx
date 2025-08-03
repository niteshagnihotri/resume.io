import { LuLoaderCircle } from "react-icons/lu";

export default function Loader() {
  return (
    <div className="flex items-center w-full h-[80vh] justify-center">
      <div className="animate-bounce">
        <LuLoaderCircle className="animate-spin text-5xl text-primary-dark" />
      </div>
    </div>
  );
}
