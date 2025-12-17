import { useEffect, useState } from 'react';

const EditPhotoForm = ({ initialData, onSubmit, loading }) => {
  const [form, setForm] = useState(initialData);

  useEffect(() => {
    setForm(initialData);
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  if (!form) return null;

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="space-y-2">
        <label className="text-sm text-slate-200">Title</label>
        <input
          name="title"
          value={form.title || ''}
          onChange={handleChange}
          required
          className="input-glass w-full rounded-2xl px-4 py-3 text-white"
          placeholder="Sunset in Santorini"
        />
      </div>
      <div className="space-y-2">
        <label className="text-sm text-slate-200">Description</label>
        <textarea
          name="description"
          value={form.description || ''}
          onChange={handleChange}
          rows="4"
          className="input-glass w-full rounded-2xl px-4 py-3 text-white"
          placeholder="Add a short story about this moment..."
        />
      </div>
      <div className="space-y-2">
        <label className="text-sm text-slate-200">Image URL</label>
        <input
          name="imageUrl"
          value={form.imageUrl || ''}
          onChange={handleChange}
          required
          className="input-glass w-full rounded-2xl px-4 py-3 text-white"
          placeholder="https://images.unsplash.com/..."
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-3 font-semibold text-white shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/40 disabled:opacity-60"
      >
        {loading ? 'Updating...' : 'Update Photo'}
      </button>
    </form>
  );
};

export default EditPhotoForm;


