import React, { useState } from 'react';
import api from '../api/axios';
import toast, { Toaster } from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

import { useParams, useNavigate, Link } from 'react-router-dom';
const noticeTypes = [
    'Announcements',
    'Newsletters',
    'Recent News',
    'Job Openings',
    'International',
];

const AddNewNotice = () => {
    const { token } = useAuth();

    const navigate = useNavigate();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [noticeType, setNoticeType] = useState('');
    const [pdfFile, setPdfFile] = useState(null);
    const [pdfUrl, setPdfUrl] = useState('');
    const [uploading, setUploading] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file && file.type === 'application/pdf') {
            setPdfFile(file);
            setPdfUrl(''); // Reset previous URL if new file selected
        } else {
            toast.error('Please select a valid PDF file');
        }
    };

    const handleUploadPdf = () => {
        if (!pdfFile) return Promise.resolve('');

        setUploading(true);

        return new Promise((resolve, reject) => {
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

                    if (response.data.isError) {
                        throw new Error(response.data.message || 'Upload failed');
                    }

                    toast.success('PDF uploaded successfully');
                    resolve(response.data.responseBody);
                } catch (err) {
                    toast.error('Failed to upload PDF');
                    reject(err);
                } finally {
                    setUploading(false);
                }
            };

            reader.onerror = () => {
                setUploading(false);
                reject(new Error('File reading failed'));
            };

            reader.readAsDataURL(pdfFile);
        });
    };


    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!title.trim() || !description.trim() || !noticeType) {
            toast.error('Please fill all required fields');
            return;
        }

        setSubmitting(true);

        try {
            let uploadedPdfUrl = '';

            // 🔥 Upload PDF first (if exists)
            if (pdfFile) {
                uploadedPdfUrl = await handleUploadPdf();
            }

            const finalTitle = `[${noticeType}] ${title.trim()}`;

            // 🔥 Create notice AFTER PDF upload
            const response = await api.post(
                'admin/notices/create',
                {
                    title: finalTitle,
                    description: description.trim(),
                    pdfUrl: uploadedPdfUrl || '',
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            if (response.data.isError) {
                throw new Error('Creation failed');
            }

            toast.success('Notice created successfully!');
            navigate('/admin/notice-list');
            // Reset form
            setTitle('');
            setDescription('');
            setNoticeType('');
            setPdfFile(null);
            setPdfUrl('');
        } catch (err) {
            toast.error('Failed to create notice');
        } finally {
            setSubmitting(false);
        }
    };












    return (
        <div className="min-h-screen bg-gray-50 py-12 px- mb-20 sm:px-6 lg:px-8">
            <Toaster position="top-right" />

            <div className="max-w-4xl mx-auto">
                {/* Back Link */}
                <Link to="/admin/notice-list" className="inline-block mb-6 text-blue-600 hover:text-blue-800 font-medium">
                    ← Back to Notice List
                </Link>

                <div className="bg-white rounded-2xl shadow-xl p-8">
                    <h2 className="text-3xl font-bold text-blue-900 mb-8">Create New Notice</h2>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        {/* Notice Type */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Notice Type <span className="text-red-500">*</span>
                            </label>
                            <select
                                value={noticeType}
                                onChange={(e) => setNoticeType(e.target.value)}
                                required
                                className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                            >
                                <option value="">Select a type</option>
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

                        {/* PDF Upload */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Attach PDF (Optional)
                            </label>
                            <input
                                type="file"
                                accept=".pdf"
                                onChange={handleFileChange}
                                className="w-full px-5 py-3 border border-gray-300 rounded-xl file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                            />

                        </div>

                        {/* Submit Button */}
                        <div className="flex justify-end pt-6">
                            <button
                                type="submit"
                                disabled={submitting || uploading}
                                className="px-10 py-4 bg-blue-600 text-white text-lg font-medium rounded-xl hover:bg-blue-700 disabled:bg-gray-400 transition shadow-lg"
                            >
                                {submitting ? 'Creating Notice...' : 'Create Notice'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AddNewNotice;