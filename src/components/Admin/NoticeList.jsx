import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import api from '../api/axios';
import toast, { Toaster } from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const NoticeList = () => {
  const { token } = useAuth();
  const [notices, setNotices] = useState([]);
  const [initialLoading, setInitialLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [search, setSearch] = useState('');

  // Modal states
  const [isToggleModalOpen, setIsToggleModalOpen] = useState(false);
  const [pendingToggleId, setPendingToggleId] = useState(null);
  const [pendingCurrentActive, setPendingCurrentActive] = useState(null);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState(null);

  const observer = useRef();

  // Infinite scroll observer
  const lastNoticeRef = useCallback(
    (node) => {
      if (initialLoading || loadingMore) return;
      if (observer.current) observer.current.disconnect();
      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          setPage((prev) => prev + 1);
        }
      });
      if (node) observer.current.observe(node);
    },
    [initialLoading, loadingMore, hasMore]
  );

  // Fetch notices
  const fetchNotices = async (pageNum) => {
    if (!hasMore && pageNum > 0) return;

    const isLoadMore = pageNum > 0;
    if (isLoadMore) setLoadingMore(true);
    else setInitialLoading(true);

    try {
      const response = await api.get(
        `admin/notices/all?page=${pageNum}&size=10&sortBy=createdAt&direction=desc&onlyActive=false`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            accept: '*/*',
          },
        }
      );

      if (response.data.isError) {
        throw new Error(response.data.message || 'Failed to fetch notices');
      }

      const newNotices = response.data.responseBody.notices || [];
      const isLast = response.data.responseBody.isLast;

      setNotices((prev) => (isLoadMore ? [...prev, ...newNotices] : newNotices));
      setHasMore(!isLast);
    } catch (error) {
      console.error(error);
      toast.error('Failed to load notices');
    } finally {
      setInitialLoading(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchNotices(page);
    }
  }, [token, page]);

  // Reset on search (optional: you can debounce and refetch if server search is added later)
  useEffect(() => {
    // For now, search is client-side only on loaded items
  }, [search]);

  // Client-side filtered notices
  const filteredNotices = useMemo(() => {
    if (!search.trim()) return notices;
    const lowerSearch = search.toLowerCase();
    return notices.filter(
      (notice) =>
        notice.title?.toLowerCase().includes(lowerSearch) ||
        notice.description?.toLowerCase().includes(lowerSearch)
    );
  }, [notices, search]);

  // Helpers
  const truncateText = (text = '', maxLength) => {
    if (!text) return '—';
    return text.length > maxLength ? `${text.substring(0, maxLength)}...` : text;
  };

  const formatDate = (dateString) => {
    if (!dateString) return '—';

    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  };


  const isValidPdfUrl = (url) => url && typeof url === 'string' && url.endsWith('.pdf');

  // Toggle handlers
  const openToggleModal = (id, active) => {
    setPendingToggleId(id);
    setPendingCurrentActive(active);
    setIsToggleModalOpen(true);
  };

  const confirmToggle = async () => {
    setIsToggleModalOpen(false);
    const loadingToast = toast.loading('Toggling status...');

    try {
      await api.patch(
        `admin/notices/toggle-status/${pendingToggleId}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setNotices((prev) =>
        prev.map((n) =>
          n.noticeId === pendingToggleId ? { ...n, active: !pendingCurrentActive } : n
        )
      );

      toast.dismiss(loadingToast);
      toast.success('Status updated');
    } catch (err) {
      toast.dismiss(loadingToast);
      toast.error('Failed to toggle status');
    }
  };

  // Delete handlers
  const openDeleteModal = (id) => {
    setPendingDeleteId(id);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    setIsDeleteModalOpen(false);
    const loadingToast = toast.loading('Deleting notice...');

    try {
      await api.delete(`admin/notices/delete/${pendingDeleteId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setNotices((prev) => prev.filter((n) => n.noticeId !== pendingDeleteId));
      toast.dismiss(loadingToast);
      toast.success('Notice deleted');
    } catch (err) {
      toast.dismiss(loadingToast);
      toast.error('Failed to delete notice');
    }
  };

  const displayedNotices = search ? filteredNotices : notices;

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 mb-20 ">
      <Toaster position="top-right" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-6">
          <h1 className="text-3xl font-bold text-blue-900">Admin Notice Management</h1>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search title or description..."
              className="px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-80"
            />

            <Link to="/admin/add-notice-management">
              <button className="px-6 py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition">
                Create New Notice
              </button>
            </Link>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Title
                  </th>
                  <th className="px-2 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Description
                  </th>
                  <th className="px-4 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Author
                  </th>

                  <th className="px-4 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    PDF
                  </th>
                  <th className="px-2 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-3 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {initialLoading ? (
                  <tr>
                    <td colSpan={7} className="px-6 py-20 text-center">
                      <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-blue-600 mx-auto"></div>
                      <p className="mt-6 text-lg text-gray-600">Loading notices...</p>
                    </td>
                  </tr>
                ) : displayedNotices.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-6 py-20 text-center">
                      <div className="text-gray-400 text-6xl mb-4">📄</div>
                      <p className="text-xl text-gray-600">
                        {search ? 'No matching notices found.' : 'No notices available.'}
                      </p>
                    </td>
                  </tr>
                ) : (
                  displayedNotices.map((notice, index) => (
                    <tr
                      key={notice.noticeId}
                      ref={index === displayedNotices.length - 1 ? lastNoticeRef : null}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">
                        {truncateText(notice.title, 60)}

                      </td>
                      <td className="px-1 py-4 text-sm text-gray-600 ">
                        {truncateText(notice.description, 120)}
                      </td>
                      <td className="px-3 w-50 py-4 text-sm text-gray-600">
                        <div>{notice.createdBy || '—'}</div>
                        <div className="text-xs text-gray-400">
                          {formatDate(notice.createdAt)}
                        </div>
                      </td>


                      <td className="px-2 py-4 whitespace-nowrap">
                        {isValidPdfUrl(notice.pdfUrl) ? (
                          <a
                            href={notice.pdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center p-2 text-sm bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition"
                          >
                            <EyeIcon className="w-4 h-4 mr-2" />View PDF
                          </a>
                        ) : (
                          <span className="px-4 py-2 bg-gray-100 text-gray-500 rounded-lg">
                            No PDF
                          </span>
                        )}
                      </td>
                      <td className="px-2 py-4 whitespace-nowrap ">
                        <div className="flex items-center  flex-col">
                          <span
                            className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${notice.active
                              ? 'bg-green-100 text-green-800'
                              : 'bg-red-100 text-red-800'
                              }`}
                          >
                            {notice.active ? 'Active' : 'Inactive'}
                          </span>
                          <button
                            onClick={() => openToggleModal(notice.noticeId, notice.active)}
                            className="text-blue-600 hover:text-blue-800 font-medium text-sm underline cursor-pointer "
                          >
                            Toggle
                          </button>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-4">
                          <Link to={`/admin/update-notice/${notice.noticeId}`}>

                            <button className="p-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition">
                              <EditIcon className="w-5 h-5" />
                            </button>
                          </Link>

                          <button
                            onClick={() => openDeleteModal(notice.noticeId)}
                            className="p-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                          >
                            <DeleteIcon className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Loading more indicator */}
          {loadingMore && (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-10 w-10 border-t-4 border-b-4 border-blue-600"></div>
              <p className="ml-4 text-lg text-gray-600">Loading more notices...</p>
            </div>
          )}

          {!hasMore && notices.length > 0 && !initialLoading && (
            <div className="text-center py-8 text-gray-500">
              You've reached the end of the list.
            </div>
          )}
        </div>
      </div>

      {/* Toggle Confirmation Modal */}
      {isToggleModalOpen && (
        <div className="fixed inset-0  bg-opacity-10 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-8 max-w-md w-full shadow-2xl">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Confirm Status Change</h2>
            <p className="text-gray-600 mb-8">
              Are you sure you want to{' '}
              <span className="font-semibold">
                {pendingCurrentActive ? 'deactivate' : 'activate'}
              </span>{' '}
              this notice?
            </p>
            <div className="flex justify-end space-x-4">
              <button
                onClick={() => setIsToggleModalOpen(false)}
                className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
              >
                Cancel
              </button>
              <button
                onClick={confirmToggle}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Yes, Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-8 max-w-md w-full shadow-2xl">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Confirm Deletion</h2>
            <p className="text-gray-600 mb-8">
              Are you sure you want to delete this notice? This action cannot be undone.
            </p>
            <div className="flex justify-end space-x-4">
              <button
                onClick={() => setIsDeleteModalOpen(false)}
                className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Icons
const EditIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
    />
  </svg>
);

const DeleteIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
    />
  </svg>
);

const EyeIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
    />
  </svg>
);

export default NoticeList;