import { motion } from 'framer-motion';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import AddPhotoForm from '../components/AddPhotoForm';
import api from '../lib/api';

const AddPhoto = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (payload) => {
    setLoading(true);
    try {
      await api.post('/api/photos', payload);
      toast.success('Photo added to your vault!');
      navigate('/dashboard');
    } catch (err) {
      const message = err.response?.data?.message || 'Unable to add photo.';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-shell">
      <div className="flex flex-col gap-2 mb-6">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300 font-semibold">Add photo</p>
        <h1 className="text-3xl font-bold text-white">Upload a new memory</h1>
        <p className="text-slate-300">Store your moments securely with SnapVault.</p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel rounded-3xl p-6"
      >
        <AddPhotoForm onSubmit={handleSubmit} loading={loading} />
      </motion.div>
    </div>
  );
};

export default AddPhoto;


