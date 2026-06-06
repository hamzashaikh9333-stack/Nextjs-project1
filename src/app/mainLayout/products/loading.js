import { Skeleton } from "@/components/ui/skeleton";

const Loading = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
      {Array.from({ length: 8 }).map((_, index) => (
        <div
          key={index}
          className="bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800"
        >
          {/* Product Image */}
          <Skeleton className="h-56 w-full rounded-none" />

          {/* Product Content */}
          <div className="p-4 space-y-3">
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-3/4" />

            <div className="flex justify-between items-center">
              <Skeleton className="h-6 w-20" />
              <Skeleton className="h-6 w-12" />
            </div>

            <Skeleton className="h-4 w-24" />

            <Skeleton className="h-10 w-full rounded-lg" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default Loading;
