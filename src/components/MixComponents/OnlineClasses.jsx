import React, { useEffect, useState } from "react";
import api from "../api/axios";

const OnlineClasses = () => {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const pageSize = 10;

  useEffect(() => {
    fetchOnlineClasses();
  }, [page]);

  const fetchOnlineClasses = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/online-classes/all", {
        params: {
          page,
          size: pageSize,
          sortBy: "createdAt",
          direction: "desc",
        },
      });

      const data = response.data.responseBody;
      setClasses(data.notices || []);
      setTotalPages(data.totalPages || 1);
    } catch (err) {
      setError("Failed to load online classes");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(date);
  };

  const isValidLink = (link) => {
    return link && (link.startsWith("http://") || link.startsWith("https://"));
  };

  if (loading && page === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-[#43559d] mb-6"></div>
        <p className="text-xl text-gray-600">Loading online classes...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-50">
        <p className="text-xl font-semibold text-red-600">{error}</p>
      </div>
    );
  }

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center text-[#43559d] mb-12">
          Online Classes
        </h2>

        {classes.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-xl text-gray-600">No online classes available at the moment.</p>
          </div>
        ) : (
          <>
            {/* Desktop: Table Layout (visible on md and above) */}
            <div className="hidden md:block">
              <div className="overflow-x-auto rounded-2xl shadow-lg bg-white">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
                        Title
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
                        Description
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
                        Created By
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
                        Link
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
                        Created At
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {classes.map((item) => (
                      <tr key={item.onlineClassId} className="hover:bg-gray-50 transition">
                        <td className="px-6 py-4 text-base font-medium text-gray-900">
                          {item.title || "Untitled"}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700 max-w-md">
                          {item.description || "No description"}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {item.createdBy || "ANARYA Open University"}
                        </td>
                        <td className="px-6 py-4 text-sm">
                          {isValidLink(item.onlineClassLink) ? (
                            <a
                              href={item.onlineClassLink}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-2 text-[#43559d] font-semibold hover:underline"
                            >
                              Join Class
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                              </svg>
                            </a>
                          ) : (
                            <span className="text-gray-500 italic">
                              {item.onlineClassLink || "No link"}
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-500 whitespace-nowrap">
                          {formatDate(item.createdAt)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mobile: Card Layout (visible below md) */}
            <div className="block md:hidden space-y-6">
              {classes.map((item) => (
                <div
                  key={item.onlineClassId}
                  className="bg-white rounded-2xl shadow-md border border-slate-200 p-6 hover:shadow-xl transition-shadow"
                >
                  <h3 className="text-xl font-bold text-[#43559d] mb-3">
                    {item.title || "Untitled Class"}
                  </h3>
                  <p className="text-gray-700 mb-4">
                    {item.description || "No description provided"}
                  </p>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-4">
                    <span className="flex items-center gap-2">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      {item.createdBy || "ANARYA Open University"}
                    </span>
                    <span className="flex items-center gap-2">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {formatDate(item.createdAt)}
                    </span>
                  </div>
                  <div>
                    {isValidLink(item.onlineClassLink) ? (
                      <a
                        href={item.onlineClassLink}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-3 bg-[#43559d] text-white font-semibold px-6 py-3 rounded-xl hover:bg-[#364580] transition-all shadow-md"
                      >
                        Join Class
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    ) : (
                      <span className="text-gray-500 italic">
                        {item.onlineClassLink ? `Link: ${item.onlineClassLink}` : "No join link"}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination (shared - responsive) */}
            {totalPages > 1 && (
              <div className="flex flex-wrap justify-center items-center gap-3 mt-12">
                <button
                  onClick={() => setPage((p) => Math.max(0, p - 1))}
                  disabled={page === 0}
                  className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-300 rounded-xl font-medium text-gray-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                  </svg>
                  Previous
                </button>

                <div className="flex flex-wrap justify-center gap-2">
                  {Array.from({ length: totalPages }, (_, i) => (
                    <button
                      key={i + 1}
                      onClick={() => setPage(i)}
                      className={`w-10 h-10 rounded-full font-medium transition-all ${
                        page === i
                          ? "bg-[#43559d] text-white shadow-md"
                          : "bg-white text-gray-700 hover:bg-slate-100 border border-slate-300"
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                  disabled={page === totalPages - 1}
                  className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-300 rounded-xl font-medium text-gray-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm"
                >
                  Next
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default OnlineClasses;