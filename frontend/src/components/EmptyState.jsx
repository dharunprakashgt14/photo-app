const EmptyState = ({ title, description, action }) => {
  return (
    <div className="glass-panel rounded-2xl p-10 text-center flex flex-col items-center gap-3">
      <div className="h-14 w-14 rounded-full bg-cyan-500/15 text-cyan-300 flex items-center justify-center text-2xl font-semibold">
        ✨
      </div>
      <h3 className="text-xl font-semibold text-white">{title}</h3>
      <p className="text-slate-300 max-w-md">{description}</p>
      {action}
    </div>
  );
};

export default EmptyState;


