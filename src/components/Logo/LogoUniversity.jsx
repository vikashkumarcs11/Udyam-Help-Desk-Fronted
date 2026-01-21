import React from 'react'
import Anaryalogo from '../assets/LOGO/LogoforFooter2.png'
const LogoUniversity = () => {
    return (
        <>


            <div className="flex flex-col items-center gap-3 text-center">

                {/* Logo + Text */}
                <div className="flex items-center gap-4">
                    <img src={Anaryalogo} alt="Anarya Logo" className="w-20 sm:w-24 md:w-35 h-auto" />

                    <div>
                        <p style={{ fontFamily: "'Libre Baskerville', serif" }} className="text-2xl sm:text-3xl md:text-5xl font-bold"
                        >
                            ANARYA
                        </p>
                        <p className="text-sm sm:text-base md:text-2xl tracking-wide">  OPEN UNIVERSITY   </p>
                    </div>
                </div>

                {/* Tagline */}
                <p className="uppercase text-xs sm:text-sm tracking-widest">
                    education for owner
                </p>

            </div>


        </>
    )
}

export default LogoUniversity