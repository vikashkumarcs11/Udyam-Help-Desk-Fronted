import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios'; // Using your axios instance
import { useAuth } from '../Context/AuthContext'; // Using your auth context
import toast from 'react-hot-toast';
const ClassList = () => {
    const [classes, setClasses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState({ text: '', isError: false });
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Form States
    const [editingId, setEditingId] = useState(null);
    const [form, setForm] = useState({ title: '', description: '', onlineClassLink: '' });

    // Get token or user from your AuthContext
    const { token } = useAuth();

    const fetchClasses = async () => {
        setLoading(true);
        try {
            // Using axios instance (api)
            const response = await api.get('/online-classes/all', {
                params: { page: 0, size: 20, sortBy: 'createdAt', direction: 'desc' },
                headers: { 'Authorization': `Bearer ${token}` }
            });

            const data = response.data;
            if (!data.isError) {
                setClasses(data.responseBody.notices || []);
            }
        } catch (error) {

            toast.error(error?.response?.data?.message, { className: "big-toast" });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (token) fetchClasses();
    }, [token]);



    const handleSave = async (e) => {
        e.preventDefault();
        try {
            let response;
            const config = { headers: { 'Authorization': `Bearer ${token}` } };

            if (editingId) {
                // Axios PUT
                response = await api.put(`/online-classes/update/${editingId}`, form, config);
            } else {
                // Axios POST
                response = await api.post('/online-classes/create', form, config);
            }

            const data = response.data;
            if (!data.isError) {

                toast.success(response.data.message, { className: "big-toast" });
                closeModal();
                fetchClasses();
            } else {

                toast.success(data.message, true, { className: "big-toast" });
            }
        } catch (error) {


            toast.error(error?.response?.data?.message, { className: "big-toast" });
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this class?')) return;
        try {
            const response = await api.delete(`/online-classes/delete/${id}`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (!response.data.isError) {

                toast.success(response.data.message, { className: "big-toast" });

                fetchClasses();
            }
        } catch (error) {
            toast.error(error?.response?.data?.message, { className: "big-toast" });
        }
    };

    const openModal = (cls = null) => {
        if (cls) {
            setEditingId(cls.onlineClassId);
            setForm({ title: cls.title, description: cls.description, onlineClassLink: cls.onlineClassLink });
        } else {
            setEditingId(null);
            setForm({ title: '', description: '', onlineClassLink: '' });
        }
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingId(null);
    };

    // --- RENDER LOGIC (STAYS THE SAME) ---
    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h1 style={styles.title}>Online Learning Portal</h1>
                <button onClick={() => openModal()} style={styles.createBtn}>
                    + Create New Class
                </button>
            </div>



            <div style={styles.card} >
                {loading ? (
                    <p style={styles.centerText}>Loading classes...</p>
                ) : classes.length === 0 ? (
                    <p style={styles.centerText}>No classes available.</p>
                ) : (
                    <table style={styles.table}>
                        <thead>
                            <tr style={styles.tableHeader}>
                                <th style={styles.th}>Class Details</th>
                                <th style={styles.th}>Instructor</th>
                                <th style={styles.th}>Schedule</th>
                                <th style={styles.th}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {classes.map((cls) => (
                                <tr key={cls.onlineClassId} style={styles.tr}>
                                    <td style={styles.td}>
                                        <div style={styles.classTitle}>{cls.title}</div>
                                        <div style={styles.classDesc}>{cls.description}</div>
                                        <a href={cls.onlineClassLink} target="_blank" rel="noreferrer" style={styles.link}>Join Link</a>
                                    </td>
                                    <td style={styles.td}>{cls.createdBy}</td>
                                    <td style={styles.td}>{new Date(cls.createdAt).toLocaleDateString()}</td>
                                    <td style={styles.td} className=' flex justify-evenly'>
                                        <button onClick={() => openModal(cls)} style={styles.editBtn}>Edit</button>
                                        <button onClick={() => handleDelete(cls.onlineClassId)} style={styles.deleteBtn}>Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            {isModalOpen && (
                <div style={styles.modalOverlay}>
                    <div style={styles.modalContent}>
                        <h2 style={styles.modalTitle}>{editingId ? 'Update Class' : 'Create New Class'}</h2>
                        <form onSubmit={handleSave}>
                            <div style={styles.formGroup}>
                                <label>Title</label>
                                <input
                                    required
                                    style={styles.input}
                                    value={form.title}
                                    onChange={e => setForm({ ...form, title: e.target.value })}
                                />
                            </div>
                            <div style={styles.formGroup}>
                                <label>Description</label>
                                <textarea
                                    style={{ ...styles.input, height: '80px' }}
                                    value={form.description}
                                    onChange={e => setForm({ ...form, description: e.target.value })}
                                />
                            </div>
                            <div style={styles.formGroup}>
                                <label>Meeting Link</label>
                                <input
                                    required
                                    style={styles.input}
                                    value={form.onlineClassLink}
                                    onChange={e => setForm({ ...form, onlineClassLink: e.target.value })}
                                />
                            </div>
                            <div style={styles.modalActions}>
                                <button type="button" onClick={closeModal} style={styles.cancelBtn}>Cancel</button>
                                <button type="submit" style={styles.saveBtn}>Save Class</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

// --- STYLES (STAYS THE SAME) ---
const styles = {
    container: { padding: '40px', marginBottom: '100px', maxWidth: '1200px', fontFamily: 'Inter, system-ui, sans-serif' },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' },
    title: { fontSize: '28px', fontWeight: '700', color: '#1e293b' },
    createBtn: { backgroundColor: '#2563eb', color: 'white', border: 'none', padding: '12px 24px', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' },
    card: { backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', overflow: 'hidden', border: '1px solid #e2e8f0' },
    table: { width: '100%', borderCollapse: 'collapse', textAlign: 'left' },
    tableHeader: { backgroundColor: '#f8fafc', borderBottom: '2px solid #e2e8f0' },
    th: { padding: '16px', color: '#64748b', fontWeight: '600', textTransform: 'uppercase', fontSize: '12px' },
    tr: { borderBottom: '1px solid #f1f5f9', transition: 'background 0.2s' },
    td: { padding: '16px', verticalAlign: 'top' },
    classTitle: { fontWeight: '600', color: '#0f172a', marginBottom: '4px' },
    classDesc: { fontSize: '14px', color: '#64748b', marginBottom: '8px' },
    link: { color: '#2563eb', textDecoration: 'none', fontSize: '13px', fontWeight: '500' },
    editBtn: { color: '#2563eb', background: 'none', border: 'none', cursor: 'pointer', marginRight: '15px', fontWeight: '500' },
    deleteBtn: { color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer', fontWeight: '500' },
    modalOverlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 },
    modalContent: { backgroundColor: 'white', padding: '32px', borderRadius: '16px', width: '100%', maxWidth: '500px', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' },
    modalTitle: { marginTop: 0, marginBottom: '24px', fontSize: '22px' },
    formGroup: { marginBottom: '16px', display: 'flex', flexDirection: 'column' },
    input: { padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1', marginTop: '4px' },
    modalActions: { display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '24px' },
    saveBtn: { backgroundColor: '#2563eb', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '6px', cursor: 'pointer' },
    cancelBtn: { backgroundColor: '#f1f5f9', color: '#475569', border: 'none', padding: '10px 20px', borderRadius: '6px', cursor: 'pointer' },
    toast: { position: 'fixed', top: '20px', right: '20px', padding: '12px 24px', borderRadius: '8px', zIndex: 2000, boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' },
    centerText: { textAlign: 'center', padding: '40px', color: '#64748b' }
};

export default ClassList;