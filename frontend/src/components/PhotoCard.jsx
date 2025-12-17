import { useState } from 'react';
import { Edit, Eye, Trash } from 'lucide-react';

const PhotoCard = ({ photo, onDelete, onEdit, onView }) => {
  const [confirmDelete, setConfirmDelete] = useState(false);

  return (
    <div className="glass-panel card-hover rounded-3xl overflow-hidden flex flex-col">
      <div className="relative">
        <img
          src={photo.imageUrl}
          alt={photo.title}
          className="h-56 w-full object-cover"
          onClick={() => onView(photo)}
        />
        <button
          onClick={() => onView(photo)}
          className="absolute bottom-3 right-3 rounded-full bg-black/60 text-white p-2 hover:bg-black/80"
        >
          <Eye size={16} />
        </button>
      </div>
      <div className="p-4 flex-1 flex flex-col gap-3">
        <div>
          <h3 className="text-lg font-semibold text-white">{photo.title}</h3>
          <p className="text-sm text-slate-300 overflow-hidden text-ellipsis">{photo.description}</p>
        </div>

        <div className="mt-auto flex items-center justify-between gap-2">
          <button
            onClick={() => onEdit(photo)}
            className="glass-panel px-3 py-2 rounded-xl text-sm text-white hover:bg-white/10 inline-flex items-center gap-2"
          >
            <Edit size={14} />
            Edit
          </button>

          {!confirmDelete ? (
            <button
              onClick={() => setConfirmDelete(true)}
              className="glass-panel px-3 py-2 rounded-xl text-sm text-rose-300 hover:bg-rose-500/10 inline-flex items-center gap-2"
            >
              <Trash size={14} />
              Delete
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => onDelete(photo)}
                className="px-3 py-2 rounded-xl bg-rose-500 text-white text-sm"
              >
                Confirm
              </button>
              <button
                onClick={() => setConfirmDelete(false)}
                className="px-3 py-2 rounded-xl text-sm text-white bg-white/10"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PhotoCard;

