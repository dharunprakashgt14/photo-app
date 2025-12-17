import PhotoCard from './PhotoCard';

const PhotoGrid = ({ photos, onDelete, onEdit, onView }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {photos.map((photo) => (
        <PhotoCard key={photo._id} photo={photo} onDelete={onDelete} onEdit={onEdit} onView={onView} />
      ))}
    </div>
  );
};

export default PhotoGrid;


