import { motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import EmptyState from '../components/EmptyState';
import Loader from '../components/Loader';
import PhotoGrid from '../components/PhotoGrid';
import PhotoModal from '../components/PhotoModal';
import api from '../lib/api';

const Dashboard = () => {
  const navigate = useNavigate();
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const fetchPhotos = async () => {
    setRefreshing(true);
    try {
      const { data } = await api.get('/api/photos');
      setPhotos(data || []);
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to load photos.';
      toast.error(message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchPhotos();
  }, []);

  const filtered = useMemo(() => {
    const term = search.toLowerCase();
    return photos.filter(
      (p) =>
        p.title?.toLowerCase().includes(term) ||
        p.description?.toLowerCase().includes(term) ||
        p.imageUrl?.toLowerCase().includes(term)
    );
  }, [photos, search]);

  const handleDelete = async (photo) => {
    try {
      const id = photo._id || photo.id;
      await api.delete(`/api/photos/${id}`);
      toast.success('Photo removed from vault');
      setPhotos((prev) => prev.filter((p) => (p._id || p.id) !== id));
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to delete photo.';
      toast.error(message);
    }
  };

  const handleEdit = (photo) => {
    navigate(`/edit/${photo._id}`, { state: { photo } });
  };

  const handleView = (photo) => {
    setSelectedPhoto(photo);
  };

  return (
    <div className="page-shell space-y-6">
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-3 justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300 font-semibold">Dashboard</p>
            <h1 className="text-3xl font-bold text-white">Your secure gallery</h1>
            <p className="text-slate-300">Browse, search, edit, and remove your stored photos.</p>
          </div>
          <button
            onClick={fetchPhotos}
            disabled={refreshing}
            className="glass-panel px-4 py-2 rounded-full text-sm text-white hover:bg-white/10"
          >
            {refreshing ? 'Refreshing...' : 'Refresh'}
          </button>
        </div>

        <div className="glass-panel rounded-2xl p-3 flex flex-wrap items-center gap-3">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title, description, or URL"
            className="input-glass w-full md:w-80 rounded-2xl px-4 py-3 text-white"
          />
          <div className="text-sm text-slate-300 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            {filtered.length} visible / {photos.length} total
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader label="Decrypting your vault..." />
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          title="No photos yet"
          description="Add your first photo to start building your secure gallery."
          action={
            <button
              onClick={() => navigate('/add')}
              className="rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 font-semibold text-white shadow-lg shadow-cyan-500/30"
            >
              Add a photo
            </button>
          }
        />
      ) : (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <PhotoGrid photos={filtered} onDelete={handleDelete} onEdit={handleEdit} onView={handleView} />
        </motion.div>
      )}

      <PhotoModal photo={selectedPhoto} onClose={() => setSelectedPhoto(null)} />
    </div>
  );
};

export default Dashboard;

