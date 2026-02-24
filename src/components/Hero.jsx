import React, { useEffect, useState, useRef } from 'react'
import videoPlay from '../components/assets/heroPage/heroVideo.mp4'
import Anaryalogo from '../components/assets/logo/LogoforFooter2.png'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import {

    FaWhatsapp,
    FaCheckCircle,
    FaRocket,
    FaLightbulb,
    FaPaintBrush,

} from 'react-icons/fa';

const Hero = () => {
    const whatsappNumber = "+919473387603";
    // Refs to target specific elements
    const englishContainerRef = useRef(null);
    const hindiContainerRef = useRef(null);

    // Refs for internal text elements to animate individually
    const engLogoRef = useRef(null);
    const engTitleRef = useRef(null);
    const engSubtitleRef = useRef(null);
    const engTaglineRef = useRef(null);

    const hinLogoRef = useRef(null);
    const hinTitleRef = useRef(null);
    const hinSubtitleRef = useRef(null);
    const hinTaglineRef = useRef(null);

    useEffect(() => {
        // Master timeline that repeats infinitely
        const tl = gsap.timeline({ repeat: -1 });

        // Helper to reset text positions before they slide in
        const resetText = (elements) => {
            gsap.set(elements, { y: 20, opacity: 0 });
        };

        const englishElements = [engLogoRef.current, engTitleRef.current, engSubtitleRef.current, engTaglineRef.current];
        const hindiElements = [hinLogoRef.current, hinTitleRef.current, hinSubtitleRef.current, hinTaglineRef.current];

        // --- SEQUENCE START ---

        // 1. Setup: Hide Hindi, Prepare English
        tl.set(hindiContainerRef.current, { x: '-100vw', opacity: 0 })
            .set(englishContainerRef.current, { x: '-100vw', opacity: 1 })
            .call(() => resetText(englishElements));

        // 2. English Slide In (Left to Center)
        tl.to(englishContainerRef.current, {
            x: '0%',
            duration: 1.2,
            ease: "power3.out"
        });

        // 3. English Text Reveal (Staggered)
        tl.to(englishElements, {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.2,
            ease: "back.out(1.7)"
        });

        // 4. Hold for reading
        tl.to({}, { duration: 2 });

        // 5. English Slide Out (Center to Right)
        tl.to(englishContainerRef.current, {
            x: '100vw',
            duration: 1.2,
            ease: "power3.in"
        });

        // --- HINDI SEQUENCE ---

        // 6. Setup Hindi
        tl.set(hindiContainerRef.current, { opacity: 1 }) // Make sure it's visible before moving
            .call(() => resetText(hindiElements));

        // 7. Hindi Slide In (Left to Center)
        tl.to(hindiContainerRef.current, {
            x: '0%',
            duration: 1.2,
            ease: "power3.out"
        });

        // 8. Hindi Text Reveal
        tl.to(hindiElements, {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.2,
            ease: "back.out(1.7)"
        });

        // 9. Hold
        tl.to({}, { duration: 2 });

        // 10. Hindi Slide Out (Center to Right)
        tl.to(hindiContainerRef.current, {
            x: '100vw',
            duration: 1.2,
            ease: "power3.in"
        });

        return () => {
            tl.kill(); // Cleanup on unmount
        };
    }, []);

    return (



        <section className="relative h-screen w-full overflow-hidden">
            
            {/* Background Video */}
            <div className="absolute inset-0 z-0">
                <video autoPlay loop
                    muted playsInline className="object-cover w-full h-full" >
                    <source src={videoPlay} type="video/mp4" />
                </video>

                <div className="absolute inset-0 bg-black/45 backdrop-blur-sm"></div>
            </div>



            <div className="absolute inset-0 z-10 flex  justify-center">
                {/* --- ENGLISH BLOCK --- */}
                <div ref={englishContainerRef} className=" absolute h-full flex mt-20 justify-center ">
                    <div className={`flex flex-col relative z-10 items-center    h-50 p-10 rounded-lg relative text-center `}>
                        <div className="flex items-center  relative  ">
                            <img src={Anaryalogo} ref={engLogoRef} alt="Anarya Logo" className="w-18 sm:w-30 md:w-40  h-auto flex  " />
                            <div className=' pt-5   md:pt-9 relative '     >
                                <p ref={engTitleRef} style={{ fontFamily: "'Libre Baskerville', serif" }} className="Course text-4xl text-white sm:text-3xl  md:text-7xl font-bold"> ANARYA</p>
                                <p ref={engSubtitleRef} className="text-2xl sm:text-base md:text-4xl text-white tracking-wide Course">  OPEN UNIVERSITY   </p>
                            </div>
                        </div>
                        <pre ref={engTaglineRef} className="uppercase text-xs sm:text-3xl font-bold pt-2 tracking-[0.4em] md:tracking-[0.3em]   absolute mt-22 md:mt-45 text-orange-500  Course pl-7 ">  education for owner   </pre>
                        <div className="flex items-center w-full mt-4 md:mt-8 gap-2">

                            <div className="flex-1 border-3 border-t border-red-700"></div>
                            <div className="h-4 w-4 border-3 rounded-full border-red-700 shrink-0"></div>
                            <div className="flex-1 border-3 border-t border-red-700"></div>
                        </div>
                    </div>
                </div>


                <div ref={hindiContainerRef} className={'h-full flex mt-20 justify-center '} >
                    <div className={`flex flex-col relative z-10 items-center   h-56 p-10 rounded-lg relative text-center `}>

                        <div className="flex items-center  relative  ">
                            <img ref={hinLogoRef} src={Anaryalogo} alt="Anarya Logo" className="w-18 sm:w-20 md:w-45  h-auto flex  " />
                            <div className='    md:pt-3 relative'>
                                <p ref={hinTitleRef} style={{ fontFamily: "'Libre Baskerville', serif" }} className="split-hindi text-5xl sm:text-5xl text-white md:text-9xl font-bold">अनार्य</p>
                                <p ref={hinSubtitleRef} className="text-2xl sm:text-base md:text-5xl text-white tracking-wide  ">  खुला विश्वविद्यालय  </p>
                            </div>
                        </div>
                        <pre ref={hinTaglineRef} className=" uppercase text-xs sm:text-2xl tracking-[0.2em] md:tracking-[0.3em] text-orange-500 font-bold  absolute mt-26 md:mt-55 ">  मालिक  बनाने  वाली शिक्षा   </pre>


                        <div className="flex items-center w-full mt-8 gap-2">

                            <div className="flex-1 border-3 border-t border-red-700"></div>
                            <div className="h-4 w-4 border-3 rounded-full border-red-700 shrink-0"></div>
                            <div className="flex-1 border-3 border-t border-red-700"></div>
                        </div>
                    </div>
                </div>



            </div>

            {/* WhatsApp Floating Button */}
            <a href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-all duration-300 animate-bounce"
            >
                <FaWhatsapp size={28} />
            </a>











            {/* <div className='flex  justify-between  w-full border-3 bg-red-900'>

                <div className='rounded-b-full bg-[#1800ad] h-80 w-25 absolute z-50'>

                </div>
                 

            </div> */}




        </section>
    )
}

export default Hero