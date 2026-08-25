import BottomNav from "./BottomNav";

export const Loading = ({ text = "Loading data..." }) => {
  return (
    <section className="bg-[#1f1f1f] h-[calc(100vh-5rem)] overflow-hidden flex flex-col items-center justify-center space-y-4">
      <span className="w-12 h-12 border-6 border-gray-300 border-t-yellow-500 rounded-full animate-spin"></span>
      <p className="text-gray-400 font-medium animate-pulse">{text}</p>

      <BottomNav />
    </section>
  );
};

export default Loading;
