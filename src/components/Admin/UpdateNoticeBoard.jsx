import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import toast, { Toaster } from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const noticeTypes = [
    'Announcements',
    'Newsletters',
    'Recent News',
    'Job Openings',
    'International',
];

const EditNotice = () => {
    const { token } = useAuth();
    const { noticeId } = useParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [uploading, setUploading] = useState(false);

    const [noticeType, setNoticeType] = useState('');
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [pdfUrl, setPdfUrl] = useState('');
    const [pdfFile, setPdfFile] = useState(null);

    // Fetch the notice by ID (since no single endpoint, fetch a large page and find it)
    useEffect(() => {
        const fetchNotice = async () => {
            setLoading(true);
            try {
                const response = await api.get(
                    `admin/notices/all?page=0&size=100&sortBy=createdAt&direction=desc&onlyActive=false`,
                    {
                        headers: { Authorization: `Bearer ${token}` },
                    }
                );

                if (response.data.isError) throw new Error('Failed to fetch notices');

                const notices = response.data.responseBody.notices || [];
                const notice = notices.find((n) => n.noticeId === noticeId);

                if (!notice) throw new Error('Notice not found');

                // Extract type from title if present
                const typeMatch = notice.title.match(/^\[([^\]]+)\]\s*(.*)/);
                const extractedType = typeMatch ? typeMatch[1] : '';
                const plainTitle = typeMatch ? typeMatch[2] : notice.title;

                setNoticeType(extractedType);
                setTitle(plainTitle);
                setDescription(notice.description || '');
                setPdfUrl(notice.pdfUrl || '');
            } catch (err) {
                toast.error(err.message || 'Failed to load notice');
                navigate('/admin/notices');
            } finally {
                setLoading(false);
            }
        };

        if (token && noticeId) fetchNotice();
    }, [token, noticeId, navigate]);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file && file.type === 'application/pdf') {
            setPdfFile(file);
        } else {
            toast.error('Please select a valid PDF file');
        }
    };

    const handleUploadPdf = async () => {
        if (!pdfFile) return;

        setUploading(true);
        const reader = new FileReader();

        reader.onload = async (event) => {
            const base64 = event.target.result.split(',')[1];

            try {
                const response = await api.post(
                    'auth/upload-base64-pdf-on-s3-bucket',
                    `"${base64}"`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                            'Content-Type': 'application/json',
                        },
                    }
                );

                if (response.data.isError) throw new Error('Upload failed');

                setPdfUrl(response.data.responseBody);
                toast.success('PDF uploaded successfully');
            } catch (err) {
                toast.error('Failed to upload PDF');
            } finally {
                setUploading(false);
            }
        };

        reader.readAsDataURL(pdfFile);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!title.trim() || !description.trim()) {
            toast.error('Title and description are required');
            return;
        }

        setSubmitting(true);

        const finalTitle = noticeType ? `[${noticeType}] ${title.trim()}` : title.trim();

        try {
            await api.put(
                `admin/notices/update/${noticeId}`,
                {
                    title: finalTitle,
                    description: description.trim(),
                    pdfUrl: pdfUrl || '',
                },
                {
                    headers: { Authorization: `Bearer ${token}` },
                }
            );

            toast.success('Notice updated successfully!');
            navigate('/admin/notice-list');
        } catch (err) {
            toast.error('Failed to update notice');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-blue-600"></div>
                <p className="ml-4 text-lg text-gray-600">Loading notice...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12 mb-20 px-4 sm:px-6 lg:px-8">
            <Toaster position="top-right" />

            <div className="max-w-4xl mx-auto">
                {/* Back Link */}
                <Link to="/admin/notice-list" className="inline-block mb-6 text-blue-600 hover:text-blue-800 font-medium">
                    ← Back to Notice List
                </Link>

                <div className="bg-white rounded-2xl shadow-xl p-8">
                    <h2 className="text-3xl font-bold text-blue-900 mb-8">Edit Notice</h2>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        {/* Notice Type */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Notice Type
                            </label>
                            <select
                                value={noticeType}
                                onChange={(e) => setNoticeType(e.target.value)}
                                className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                            >
                                <option value="">No Type</option>
                                {noticeTypes.map((type) => (
                                    <option key={type} value={type}>
                                        {type}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Title */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Title <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                required
                                placeholder="Enter notice title"
                                className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                            />
                            {noticeType && title && (
                                <p className="mt-3 text-sm text-gray-600">
                                    <span className="font-medium">Preview in list:</span> [{noticeType}] {title}
                                </p>
                            )}
                        </div>

                        {/* Description */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Description <span className="text-red-500">*</span>
                            </label>
                            <textarea
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                required
                                rows={8}
                                placeholder="Enter detailed description"
                                className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition resize-none"
                            />
                        </div>

                        {/* Current PDF */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Current PDF
                            </label>
                            {pdfUrl && pdfUrl.endsWith('.pdf') ? (
                                <a
                                    href={pdfUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition"
                                >
                                    View Current PDF
                                </a>
                            ) : (
                                <span className="text-gray-500">No PDF attached</span>
                            )}
                        </div>

                        {/* Replace PDF */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Replace PDF (Optional)
                            </label>
                            <input
                                type="file"
                                accept=".pdf"
                                onChange={handleFileChange}
                                className="w-full px-5 py-3 border border-gray-300 rounded-xl file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                            />

                            {pdfFile && (
                                <div className="mt-6">
                                    <p className="text-sm text-gray-600 mb-3">
                                        Selected file: <span className="font-medium">{pdfFile.name}</span> ({(pdfFile.size / 1024 / 1024).toFixed(2)} MB)
                                    </p>
                                    <button
                                        type="button"
                                        onClick={handleUploadPdf}
                                        disabled={uploading}
                                        className="px-6 py-3 bg-green-600 text-white font-medium rounded-xl hover:bg-green-700 disabled:bg-gray-400 transition"
                                    >
                                        {uploading ? 'Uploading...' : 'Upload New PDF'}
                                    </button>
                                </div>
                            )}

                            {pdfFile && pdfUrl && !uploading && (
                                <div className="mt-6 p-4 bg-green-50 rounded-xl">
                                    <p className="text-sm text-green-800 font-medium mb-2">✓ New PDF uploaded and ready</p>
                                    <a href={pdfUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">
                                        View New PDF
                                    </a>
                                </div>
                            )}
                        </div>

                        {/* Submit */}
                        <div className="flex justify-end pt-6">
                            <button
                                type="submit"
                                disabled={submitting}
                                className="px-10 py-4 bg-green-600 text-white text-lg font-medium rounded-xl hover:bg-green-700 disabled:bg-gray-400 transition shadow-lg"
                            >
                                {submitting ? 'Saving Changes...' : 'Save Changes'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default EditNotice;