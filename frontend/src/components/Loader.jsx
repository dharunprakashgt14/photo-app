const Loader = ({ label = 'Loading...' }) => {
  return (
    <div className="flex flex-col items-center gap-3 text-slate-200">
      <div className="h-12 w-12 border-4 border-cyan-400/50 border-t-cyan-400 rounded-full animate-spin" />
      <p className="text-sm tracking-wide text-slate-300">{label}</p>
    </div>
  );
};

export default Loader;


