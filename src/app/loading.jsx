export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div
        className="flex items-center gap-2"
        role="status"
        aria-label="Loading"
      >
        {[0, 1, 2].map((item) => (
          <span
            key={item}
            className="h-3 w-3 animate-bounce rounded-full bg-gray-300"
            style={{ animationDelay: `${item * 0.15}s` }}
          />
        ))}
      </div>
    </div>
  );
}
