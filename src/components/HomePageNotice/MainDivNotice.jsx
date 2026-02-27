import React from 'react'
import NoticeBoard from './NoticeBoard'
import Founder from './Founder'
import './NoticeBoard.css'
const MainDivNotice = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 h-170 md:p-20">
            <Founder />
            <NoticeBoard />
 
        </div>
    )
}

export default MainDivNotice