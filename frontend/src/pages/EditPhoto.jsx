import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import EditPhotoForm from '../components/EditPhotoForm';
import EmptyState from '../components/EmptyState';
import Loader from '../components/Loader';
import api from '../lib/api';

const EditPhoto = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [photo, setPhoto] = useState(location.state?.photo || null);
  const [loading, setLoading] = useState(!location.state?.photo);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!photo) {
      const load = async () => {
        try {
          const { data } = await api.get('/api/photos');
          const found = data.find((p) => p._id === id);
          setPhoto(found || null);
        } catch (err) {
          toast.error(err.response?.data?.message || 'Failed to fetch photo.');
        } finally {
          setLoading(false);
        }
      };
      load();
    }
  }, [id, photo]);

  const handleSubmit = async (payload) => {
    setSaving(true);
    try {
      await api.put(`/api/photos/${id}`, payload);
      toast.success('Photo updated successfully');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="page-shell flex justify-center py-20">
        <Loader label="Loading photo..." />
      </div>
    );
  }

  if (!photo) {
    return (
      <div className="page-shell">
        <EmptyState
          title="Photo not found"
          description="We couldn't locate this photo. It might have been removed."
          action={
            <button
              onClick={() => navigate('/dashboard')}
              className="rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 font-semibold text-white shadow-lg shadow-cyan-500/30"
            >
              Back to dashboard
            </button>
          }
        />
      </div>
    );
  }

  return (
    <div className="page-shell">
      <div className="flex flex-col gap-2 mb-6">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300 font-semibold">Edit photo</p>
        <h1 className="text-3xl font-bold text-white">Update "{photo.title}"</h1>
        <p className="text-slate-300">Adjust details and keep your gallery fresh.</p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel rounded-3xl p-6"
      >
        <EditPhotoForm initialData={photo} onSubmit={handleSubmit} loading={saving} />
      </motion.div>
    </div>
  );
};

export default EditPhoto;


