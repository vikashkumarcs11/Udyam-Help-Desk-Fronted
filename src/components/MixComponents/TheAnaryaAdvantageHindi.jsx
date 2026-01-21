import React, { useEffect, useRef } from 'react';
const items = [
    {
        title: "सांस्कृतिक विविधता और जीवंत समुदाय",
        description:
            "विभिन्न संस्कृतियों से आने वाले छात्र वैश्विक परंपराओं का उत्सव मनाते हैं, जो समावेशिता, सांस्कृतिक आदान-प्रदान और त्योहारों तथा छात्र क्लबों के माध्यम से नेतृत्व विकास को बढ़ावा देता है।",
        imageUrl:
            "https://i0.wp.com/avenuemail.in/wp-content/uploads/2025/02/DALL%C2%B7E-2025-02-27-16.33.23-A-vibrant-collage-representing-Indias-cultural-diversity.-The-image-includes-children-learning-about-Indias-traditions-engaging-in-activities-like-.webp?resize=696%2C398&ssl=1",
    },
    {
        title: "शैक्षणिक उत्कृष्टता और नवाचार",
        description:
            "विश्व-स्तरीय फैकल्टी, अत्याधुनिक पाठ्यक्रम और शोध के अवसर जो छात्रों को वैश्विक स्तर की सफलता के लिए तैयार करते हैं।",
        imageUrl:
            "https://ekyaschools.com/wp-content/uploads/2024/11/Ekya-156-1-scaled.jpg.webp",
    },
    {
        title: "खेल एवं सह-पाठ्यचर्या उत्कृष्टता",
        description:
            "आधुनिक खेल सुविधाएँ, उत्सव और प्रतियोगिताएँ अकादमिक शिक्षा के साथ-साथ नेतृत्व, टीमवर्क और रचनात्मकता को पोषित करती हैं।",
        imageUrl:
            "https://noida.amity.edu/admissions-2026/images/advantage-pic7.jpg",
    },
    {
        title: "समावेशी छात्रवृत्ति और वित्तीय सहायता",
        description:
            "व्यापक छात्रवृत्तियाँ यह सुनिश्चित करती हैं कि हर योग्य छात्र—चाहे उसकी पृष्ठभूमि कुछ भी हो—गुणवत्तापूर्ण शिक्षा प्राप्त कर सके और अपने सपनों को साकार कर सके।",
        imageUrl:
            "https://noida.amity.edu/admissions-2026/images/advantage-pic5.jpg",
    },
    {
        title: "समग्र विकास और सहयोग",
        description:
            "मानसिक स्वास्थ्य, खेल, कला, योग, नेतृत्व प्रशिक्षण और व्यक्तिगत मेंटरिंग पर ध्यान देकर छात्रों का पूर्ण विकास सुनिश्चित किया जाता है।",
        imageUrl:
            "https://noida.amity.edu/admissions-2026/images/advantage-pic8.jpg",
    },
];



const advantageItems = [...items, ...items];

const TheAnaryaAdvantageHindi = () => {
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
                <h2 className="text-4xl font-bold text-center text-red-600 mb-10">     अनार्या की विशेषताएँ  </h2>
 
                <div className="relative">
                    <div className="max-w-7xl mx-auto px-4">
                        <div ref={sliderRef} className="flex gap-6 sm:gap-10 md:gap-14 overflow-x-auto scroller-none w-full snap-x snap-mandatory"    >
                            {advantageItems.map((item, index) => (
                                <div key={index} className="group snap-start mt-2 flex-shrink-0 w-[82vw] sm:w-[calc((100%-2.5rem)/2)] md:w-[calc((100%-7rem)/3)] border flex flex-row bg-[#1800ad] rounded-xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2  md:h-[400px]"
                                >

                                    <div className="w-1/2 p-4 md:p-6 flex flex-col justify-center text-white">
                                        <h3 className="text-xl md:text-2xl font-bold text-amber-400 mb-2 leading-tight">  {item.title}     </h3>
                                        <p className="text-sm  opacity-90">     {item.description}     </p>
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

        </>
    );
};

export default TheAnaryaAdvantageHindi
