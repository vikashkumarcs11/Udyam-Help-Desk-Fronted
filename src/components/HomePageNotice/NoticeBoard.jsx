import React from 'react';
const notices = [
    {
        id: 1,
        text: "School will remain closed tomorrow due to ongoing maintenance work.",
        date: "Feb 26, 2026"
    },
    {
        id: 2,
        text: "Final examination schedules have been published on the student portal.",
        date: "Feb 24, 2026"
    },
    {
        id: 3,
        text: "Annual Sports Day registration closes this Friday. Please submit your forms.",
        date: "Feb 20, 2026"
    },
    {
        id: 4,
        text: "A Parent-Teacher meeting is scheduled for next Saturday at 10:00 AM.",
        date: "Feb 18, 2026"
    },
    {
        id: 5,
        text: "Science Fair projects must be submitted to the lab by the end of the week.",
        date: "Feb 15, 2026"
    }
];

const NoticeBoard = () => {
    return (
        <div className="w-full max-w-[500px] mx-auto bg-white rounded-lg shadow-md overflow-hidden border border-gray-200">
            <div className="bg-red-600 text-white py-3 px-4 font-bold text-lg text-center">
                NOTICE BOARD
            </div>

            <div className="h-[500px] overflow-hidden relative bg-gradient-to-b from-gray-50 via-white to-gray-50">
                <div className="absolute inset-0 flex flex-col animate-scroll-up hover:[animation-play-state:paused]">
                    <div className="flex flex-col gap-4 py-6 px-5">
                        {notices.map((notice) => (
                            <div key={`first-${notice.id}`}
                                className="bg-white p-2 rounded-md shadow-sm border-l-4 border-red-500 text-gray-700 hover:bg-slate-100  cursor-pointer"
                            >
                                <p className="font-medium">{notice.text}
                                    <span className="bg-red-600 text-white text-[10px] px-2 py-[2px] rounded-full animate-pulse">    NEW  </span>
                                </p>
                                <p className="text-xs text-gray-400 mt-1 text-right">{notice.date}</p>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </div>
    );
};
export default NoticeBoard;