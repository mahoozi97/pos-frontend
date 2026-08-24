const FullScreenLoader = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1f1f1f] backdrop-blur-sm">
      {/* Spinner */}
      <div className="w-12 h-12 border-6 border-gray-300 border-t-yellow-500 rounded-full animate-spin"></div>
    </div>
  );
};

export default FullScreenLoader;
