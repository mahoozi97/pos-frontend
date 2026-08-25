import BottomNav from "./BottomNav";

export const Error = ({ message = "Unable to load data", onRetry }) => {
  return (
    <section className="bg-[#1f1f1f] h-[calc(100vh-5rem)] overflow-hidden flex flex-col items-center justify-center space-y-4">
      {/* Optional SVG Icon (Tailwind Heroicons style) */}
      <svg
        className="w-16 h-16 text-red-500/80"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
        />
      </svg>

      <div className="text-center">
        <h2 className="text-xl font-semibold text-gray-200">
          Something went wrong
        </h2>
        <p className="text-gray-500 mt-1">{message}</p>
      </div>

      {/* Optional: A button to refetch the data */}
      {onRetry && (
        <button onClick={onRetry} className="btn btn-outline btn-error mt-4">
          Try Again
        </button>
      )}

      <BottomNav />
    </section>
  );
};
