import { X } from 'lucide-react';

const PhotoModal = ({ photo, onClose }) => {
  if (!photo) return null;

  return (
    <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-md flex items-center justify-center px-4">
      <div className="relative max-w-4xl w-full glass-panel rounded-3xl overflow-hidden">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-white/80 hover:text-white rounded-full bg-black/40 p-2"
        >
          <X size={18} />
        </button>
        <div className="grid md:grid-cols-2 gap-6">
          <img src={photo.imageUrl} alt={photo.title} className="w-full h-full object-cover max-h-[70vh]" />
          <div className="p-6 flex flex-col gap-3">
            <p className="text-xs uppercase tracking-[0.2em] text-cyan-300 font-semibold">Preview</p>
            <h3 className="text-2xl font-semibold text-white">{photo.title}</h3>
            <p className="text-slate-200 leading-relaxed">{photo.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhotoModal;


