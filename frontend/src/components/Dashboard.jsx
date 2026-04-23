import React, { useState, useEffect } from 'react';
import api from '../api';
import { Plus, Trash2, Edit2, Search, Send, CheckCircle, Clock } from 'lucide-react';

const Dashboard = () => {
  const [grievances, setGrievances] = useState([]);
  const [formData, setFormData] = useState({ title: '', description: '', category: 'Academic' });
  const [searchTerm, setSearchTerm] = useState('');
  const [editingId, setEditingId] = useState(null);

  const fetchGrievances = async () => {
    try {
      const { data } = await api.get('/grievances');
      setGrievances(data.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchGrievances();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/grievances/${editingId}`, formData);
        setEditingId(null);
      } else {
        await api.post('/grievances', formData);
      }
      setFormData({ title: '', description: '', category: 'Academic' });
      fetchGrievances();
    } catch (err) {
      console.error(err);
    }
  };

  const handleSearch = async () => {
    try {
      const { data } = await api.get(`/grievances/search?title=${searchTerm}`);
      setGrievances(data.data);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteGrievance = async (id) => {
    if (window.confirm('Delete this grievance?')) {
      try {
        await api.delete(`/grievances/${id}`);
        fetchGrievances();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const startEdit = (g) => {
    setEditingId(g._id);
    setFormData({ title: g.title, description: g.description, category: g.category });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="container">
      <div className="grid">
        {/* Form Section */}
        <div className="glass-card">
          <h3 className="mb-4">{editingId ? 'Edit Grievance' : 'Submit New Grievance'}</h3>
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="label">Title</label>
              <input 
                className="input" 
                value={formData.title} 
                onChange={(e) => setFormData({...formData, title: e.target.value})} 
                required 
              />
            </div>
            <div className="mb-4">
              <label className="label">Category</label>
              <select 
                className="input" 
                value={formData.category} 
                onChange={(e) => setFormData({...formData, category: e.target.value})}
              >
                <option>Academic</option>
                <option>Hostel</option>
                <option>Transport</option>
                <option>Other</option>
              </select>
            </div>
            <div className="mb-4">
              <label className="label">Description</label>
              <textarea 
                className="input" 
                rows="4" 
                value={formData.description} 
                onChange={(e) => setFormData({...formData, description: e.target.value})} 
                required 
              ></textarea>
            </div>
            <div className="flex gap-2">
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                    <Send size={18} /> {editingId ? 'Update' : 'Submit'}
                </button>
                {editingId && (
                    <button type="button" className="btn btn-secondary" onClick={() => {
                        setEditingId(null);
                        setFormData({ title: '', description: '', category: 'Academic' });
                    }}>Cancel</button>
                )}
            </div>
          </form>
        </div>

        {/* List Section */}
        <div style={{ gridColumn: 'span 2' }}>
          <div className="flex justify-between items-center mb-4">
            <h3>My Grievances</h3>
            <div className="flex" style={{ gap: '0.5rem' }}>
              <input 
                className="input" 
                placeholder="Search..." 
                value={searchTerm} 
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ width: '200px' }}
              />
              <button className="btn btn-secondary" onClick={handleSearch}><Search size={18}/></button>
            </div>
          </div>

          <div className="grid" style={{ gridTemplateColumns: '1fr' }}>
            {grievances.map(g => (
              <div key={g._id} className="glass-card mb-4" style={{ padding: '1.5rem' }}>
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <span className="badge badge-pending" style={{ background: g.status === 'Resolved' ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)', color: g.status === 'Resolved' ? 'var(--success)' : 'var(--danger)' }}>
                      {g.status}
                    </span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginLeft: '1rem' }}>
                      {new Date(g.createdAt).toLocaleDateString()} • {g.category}
                    </span>
                  </div>
                  <div className="flex" style={{ gap: '0.5rem' }}>
                    <button className="btn btn-secondary" style={{ padding: '0.5rem' }} onClick={() => startEdit(g)}><Edit2 size={16}/></button>
                    <button className="btn btn-secondary" style={{ padding: '0.5rem', color: 'var(--danger)' }} onClick={() => deleteGrievance(g._id)}><Trash2 size={16}/></button>
                  </div>
                </div>
                <h4 className="mb-4">{g.title}</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{g.description}</p>
              </div>
            ))}
            {grievances.length === 0 && (
                <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
                    <Clock size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
                    <p>No grievances found.</p>
                </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
