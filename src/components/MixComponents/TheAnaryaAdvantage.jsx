import React, { useEffect, useRef } from 'react';
import TheAnaryaAdvantageHindi from './TheAnaryaAdvantageHindi';

const items = [
    {
        title: "Cultural Diversity Vibrant Community",
        description: "A multicultural student body celebrates global traditions, promoting inclusivity, exchange, and leadership through festivals and student clubs.",
        imageUrl: "https://i0.wp.com/avenuemail.in/wp-content/uploads/2025/02/DALL%C2%B7E-2025-02-27-16.33.23-A-vibrant-collage-representing-Indias-cultural-diversity.-The-image-includes-children-learning-about-Indias-traditions-engaging-in-activities-like-.webp?resize=696%2C398&ssl=1",
    },
    {
        title: "Academic Excellence & Innovation",
        description: "World-class faculty, cutting-edge curriculum, and research opportunities that prepare students for global success.",
        imageUrl: "https://ekyaschools.com/wp-content/uploads/2024/11/Ekya-156-1-scaled.jpg.webp",
    },
    {
        title: "Sports & Extra-Curricular Excellence",
        description: "Modern sports facilities, festivals, and competitions nurture leadership, teamwork, and creativity beyond academics.",
        imageUrl: "https://noida.amity.edu/admissions-2026/images/advantage-pic7.jpg",
    },
    {
        title: "Inclusive Scholarships & Financial Aid",
        description: "Comprehensive scholarships ensure every deserving student—irrespective of background—can access quality education and pursue their dreams.",
        imageUrl: "https://noida.amity.edu/admissions-2026/images/advantage-pic5.jpg"
    },
    {
        title: "Holistic Development & Support",
        description: "Focus on mental well-being, sports, arts, yoga, leadership training, and personalized mentoring for complete growth.",
        imageUrl: "https://noida.amity.edu/admissions-2026/images/advantage-pic8.jpg",
    },
];

// Duplicate for seamless infinite scroll
const advantageItems = [...items, ...items];

const TheAnaryaAdvantage = () => {
    const sliderRef = useRef(null);
    const intervalRef = useRef(null);

    useEffect(() => {
        const slider = sliderRef.current;
        if (!slider || slider.children.length === 0) return;

        const initSlider = () => {
            const firstCard = slider.children[0];
            const computedStyle = getComputedStyle(slider);
            const gapPx = parseFloat(computedStyle.gap) || 0;
            const step = firstCard.offsetWidth + gapPx;
            const loopPoint = items.length * step; // Approximate loop point

            // Clear any existing interval
            if (intervalRef.current) clearInterval(intervalRef.current);

            intervalRef.current = setInterval(() => {
                slider.scrollBy({ left: step, behavior: 'smooth' });

                // Reset seamlessly when we pass the original set (with small tolerance for smooth animation)
                if (slider.scrollLeft >= loopPoint - step) {
                    setTimeout(() => {
                        if (slider.scrollLeft >= loopPoint - step * 1.5) {
                            slider.scrollTo({ left: 0, behavior: 'instant' });
                        }
                    }, 700); // Roughly matches smooth scroll duration
                }
            }, 6500);
        };

        // Initial setup after DOM/images likely loaded
        const timer = setTimeout(initSlider, 1000);
        // Handle window resize: reset position and recalculate step/gap
        const handleResize = () => {
            slider.scrollTo({ left: 0, behavior: 'instant' });
            initSlider();
        };
        window.addEventListener('resize', handleResize);

        return () => {
            clearTimeout(timer);
            if (intervalRef.current) clearInterval(intervalRef.current);
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return (
        <>
            <div className="overflow-hidden px-4 lg:px-25 py-12 bg-gray-50 border">
                <h2 className="md:text-4xl text-3xl font-bold text-center text-red-600 md:mb-10 mb-5">     The Anarya Advantage </h2>

                <div className="relative ">
                    <div className="max-w-7xl mx-auto px-4 ">
                        <div ref={sliderRef} className="flex gap-6 sm:gap-10 md:gap-14 overflow-x-auto scroller-none w-full snap-x snap-mandatory"    >
                            {advantageItems.map((item, index) => (
                                <div key={index} className="group snap-start mt-2 flex-shrink-0 w-[83vw] sm:w-[calc((100%-2.5rem)/2)] md:w-[calc((100%-7rem)/3)] border flex flex-row bg-[#1800ad] rounded-xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 md:h-[400px]"
                                >

                                    <div className="w-1/2 p-4 md:p-6 flex flex-col justify-center text-white">
                                        <h3 className="text-xl md:text-2xl font-bold text-amber-400 mb-4 leading-tight">  {item.title}     </h3>
                                        <p className="text-sm md:text-base opacity-90">     {item.description}     </p>
                                    </div>

                                    {/* Image Side */}
                                    <div className="w-1/2 overflow-hidden">
                                        <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <TheAnaryaAdvantageHindi />
        </>
    );
};

export default TheAnaryaAdvantage;