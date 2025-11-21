// components/GlobalLoader.tsx
import { BarLoader } from "react-spinners";
import { useLoading } from "./LoadingContext";

const GlobalLoader = () => {
  const { isLoading } = useLoading();

  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 z-[99999] bg-opacity-0 pointer-events-auto flex items-start justify-center">
      <div className="w-full">
        <BarLoader
          color="#3B82F6"
          width="100%"
          height={6}
          speedMultiplier={1}
        />
      </div>
    </div>
  );
};

export default GlobalLoader;
