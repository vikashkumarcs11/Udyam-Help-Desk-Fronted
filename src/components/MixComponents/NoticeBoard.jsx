import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../api/axios';

const noticeTypes = [
  'Announcements',
  'Newsletters',
  'Recent News',
  'Job Openings',
  'International',
];

const allTabs = ['All', ...noticeTypes];

const NoticeBoard = () => {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedType, setSelectedType] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const tableRef = useRef(null);

  const [searchParams] = useSearchParams();

  useEffect(() => {
    const typeFromUrl = searchParams.get('type');
    if (typeFromUrl && allTabs.includes(typeFromUrl)) {
      setSelectedType(typeFromUrl);
    } else {
      setSelectedType('All');
    }
  }, [searchParams]);

  useEffect(() => {
    const fetchNotices = async () => {
      setLoading(true);
      try {
        const response = await api.get(
          'admin/notices/all?page=0&size=200&sortBy=createdAt&direction=desc&onlyActive=true'
        );

        const data = response.data;

        if (data.isError) {
          throw new Error(data.message || 'Error');
        }

        setNotices(data.responseBody?.notices || []);
      } catch (err) {
        console.error('Notice fetch error:', err);
        setNotices([]);
      } finally {
        setLoading(false);
      }
    };

    fetchNotices();
  }, []);

  // Reset page on type change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedType]);

  // Filter by type
  const filteredNotices = notices.filter((notice) => {
    if (selectedType === 'All') return true;
    const typeMatch = notice.title.match(/^\[([^\]]+)\]/);
    return typeMatch && typeMatch[1] === selectedType;
  });

  // Extract clean title and type
  const getNoticeData = (notice) => {
    const typeMatch = notice.title.match(/^\[([^\]]+)\]\s*(.*)/);
    const type = typeMatch ? typeMatch[1] : 'Uncategorized';
    const cleanTitle = typeMatch ? typeMatch[2].trim() || 'Untitled' : notice.title.trim() || 'Untitled';
    return { type, cleanTitle };
  };

  // Pagination
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentNotices = filteredNotices.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredNotices.length / itemsPerPage);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    tableRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleTabClick = (type) => {
    setSelectedType(type);

    if (type === 'All') {
      window.history.replaceState(null, '', '/notice-board');
    } else {
      window.history.replaceState(null, '', `/notice-board?type=${type}`);
    }

    tableRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  const truncateDescription = (text, maxLength = 150) => {
    if (!text) return '—';
    return text.length > maxLength ? `${text.substring(0, maxLength)}...` : text;
  };

  const getTypeColor = (type) => {
    const colors = {
      'Announcements': 'bg-purple-100 text-purple-800',
      'Newsletters': 'bg-green-100 text-green-800',
      'Recent News': 'bg-blue-100 text-blue-800',
      'Job Openings': 'bg-yellow-100 text-yellow-800',
      'International': 'bg-red-100 text-red-800',
      'Uncategorized': 'bg-gray-100 text-gray-800',
    };
    return colors[type] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold">Notice Board</h1>
          <p className="mt-4 text-xl">Latest updates from ANARYA Open University</p>
        </div>
      </div>

      {/* Tabs/Navbar */}
      <div className="sticky top-0 bg-white shadow-md z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto py-4 space-x-8 whitespace-nowrap scrollbar-hide">
            {allTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => handleTabClick(tab)}
                className={`px-6 py-3 font-semibold text-lg transition-colors flex-shrink-0 ${
                  selectedType === tab
                    ? 'text-blue-900 border-b-4 border-blue-900'
                    : 'text-gray-600 hover:text-blue-900'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" ref={tableRef}>
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-900"></div>
            <p className="ml-6 text-xl text-gray-600">Loading notices...</p>
          </div>
        ) : currentNotices.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-gray-400 text-8xl mb-6">📭</div>
            <p className="text-2xl text-gray-600">
              {selectedType === 'All'
                ? 'No notices available at the moment.'
                : `No ${selectedType} notices available.`}
            </p>
          </div>
        ) : (
          <>
            {/* Desktop: Table (unchanged style) */}
            <div className="hidden md:block">
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-8 py-5 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
                          Date
                        </th>
                        <th className="px-8 py-5 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
                          Type
                        </th>
                        <th className="px-8 py-5 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
                          Title
                        </th>
                        <th className="px-8 py-5 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
                          Description
                        </th>
                        <th className="px-8 py-5 text-center text-sm font-semibold text-gray-700 uppercase tracking-wider">
                          PDF
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {currentNotices.map((notice) => {
                        const { type, cleanTitle } = getNoticeData(notice);
                        return (
                          <tr key={notice.noticeId} className="hover:bg-gray-50 transition-colors">
                            <td className="px-8 py-6 text-sm text-gray-600 whitespace-nowrap">
                              {formatDate(notice.createdAt)}
                            </td>
                            <td className="px-8 py-6">
                              <span className={`inline-flex px-4 py-2 text-xs font-semibold rounded-full ${getTypeColor(type)}`}>
                                {type}
                              </span>
                            </td>
                            <td className="px-8 py-6 text-lg font-medium text-gray-900">
                              {cleanTitle}
                            </td>
                            <td className="px-8 py-6 text-sm text-gray-700">
                              {truncateDescription(notice.description)}
                            </td>
                            <td className="px-8 py-6 text-center">
                              {notice.pdfUrl && notice.pdfUrl.endsWith('.pdf') ? (
                                <a
                                  href={notice.pdfUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center px-5 py-3 bg-blue-900 text-white font-medium rounded-xl hover:bg-blue-800 transition"
                                >
                                  View PDF
                                </a>
                              ) : (
                                <span className="text-gray-400">—</span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Mobile: Card Layout */}
            <div className="block md:hidden space-y-6">
              {currentNotices.map((notice) => {
                const { type, cleanTitle } = getNoticeData(notice);
                const hasPdf = notice.pdfUrl && notice.pdfUrl.endsWith('.pdf');

                return (
                  <div
                    key={notice.noticeId}
                    className="bg-white rounded-2xl shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <p className="text-sm text-gray-600 font-medium">
                          {formatDate(notice.createdAt)}
                        </p>
                        <span className={`mt-2 inline-flex px-4 py-2 text-xs font-semibold rounded-full ${getTypeColor(type)}`}>
                          {type}
                        </span>
                      </div>
                      {hasPdf && (
                        <a
                          href={notice.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-900 font-semibold text-sm hover:underline"
                        >
                          View PDF →
                        </a>
                      )}
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {cleanTitle}
                    </h3>

                    <p className="text-gray-700 text-base leading-relaxed">
                      {notice.description || 'No description provided.'}
                    </p>

                    {!hasPdf && (
                      <p className="mt-4 text-gray-400 text-sm">— No PDF attached —</p>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Pagination (shared) */}
            {totalPages > 1 && (
              <div className="flex flex-wrap justify-center items-center mt-12 gap-3">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="px-6 py-3 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  Previous
                </button> 

                <div className="flex flex-wrap justify-center gap-2">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => handlePageChange(page)}
                      className={`w-10 h-10 rounded-full transition ${
                        currentPage === page
                          ? 'bg-blue-900 text-white'
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="px-6 py-3 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default NoticeBoard;