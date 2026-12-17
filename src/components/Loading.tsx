interface LoadingProps {
  message?: string;
}

// skeleton loading
const SKELETON_COUNT = 5;

export default function Loading({ message = "A carregar…" }: LoadingProps) {
  return (
    <div role="status" className="flex flex-col gap-5">
      <div aria-hidden="true" className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5">
        {Array.from({ length: SKELETON_COUNT }, (_, i) => (
          <div
            key={i}
            className="aspect-2/3 animate-pulse rounded-[18px] bg-[#1D1D21] motion-reduce:animate-none"
          />
        ))}
      </div>
      <p className="text-[22px] font-medium tracking-[-0.03em]">{message}</p>
    </div>
  );
}
