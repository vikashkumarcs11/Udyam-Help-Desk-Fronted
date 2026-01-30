import React from "react";
import Lottie from "lottie-react";
// Importing assets as per your structure
import Books from "../../assets/Lottis/Books.json";
import Booksstack from "../../assets/Lottis/Booksstack.json";
import learning from "../../assets/Lottis/learning.json";

const AboutUniversity = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      {/* ==================== 
          HEADER / INTRODUCTION SECTION 
          Lottie: learning
      ==================== */}
      <section className="relative w-full overflow-hidden bg-white shadow-sm " id="about-university">
        <div className="container mx-auto px-6 py-16 lg:py-24">
          <div className="flex justify-center items-center flex-col pb-20 ">
            <h1 className="text-4xl lg:text-6xl font-bold text-blue-900 mb-6 "> Anarya Open University</h1>
            <span className="block text-2xl lg:text-5xl text-blue-700 mt-2 font-bold">अनार्य मुक्त विश्वविद्यालय</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="z-10">
              <div className="space-y-6 text-gray-700 leading-relaxed">
                {/* English Intro */}
                <div>
                  <h2 className="text-xl font-semibold text-blue-800 mb-2 underline decoration-blue-300 decoration-2 underline-offset-4">
                    Introduction
                  </h2>
                  <p className="mb-4">
                    Anarya Open University is a learner-centric institution
                    dedicated to providing flexible, inclusive, and quality
                    education through open and distance learning modes. The
                    university aims to make higher education accessible to
                    students from diverse backgrounds, including working
                    professionals, rural learners, and individuals seeking
                    lifelong learning opportunities.
                  </p>
                  <p>
                    With a focus on academic excellence, skill development, and
                    innovation, Anarya Open University integrates modern
                    teaching methodologies, digital learning platforms, and
                    industry-relevant programs to empower learners and prepare
                    them for global challenges.
                  </p>
                </div>

                {/* Hindi Intro */}
                <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                  <h3 className="text-lg font-semibold text-blue-800 mb-2">
                    परिचय (Introduction)
                  </h3>
                  <p className="mb-3">
                    अनार्य मुक्त विश्वविद्यालय एक शिक्षार्थी-केंद्रित संस्थान है, जो
                    ओपन एवं डिस्टेंस लर्निंग के माध्यम से गुणवत्तापूर्ण, सुलभ और
                    लचीली शिक्षा प्रदान करने के लिए समर्पित है। यह विश्वविद्यालय
                    उन विद्यार्थियों के लिए विशेष रूप से उपयोगी है जो कार्यरत
                    हैं, ग्रामीण क्षेत्रों से आते हैं या आजीवन शिक्षा प्राप्त
                    करना चाहते हैं।
                  </p>
                  <p>
                    अनार्य मुक्त विश्वविद्यालय आधुनिक शिक्षण तकनीकों, डिजिटल लर्निंग
                    प्लेटफॉर्म और उद्योग-उन्मुख पाठ्यक्रमों के माध्यम से
                    विद्यार्थियों को सशक्त बनाती है, ताकि वे शैक्षणिक और
                    व्यावसायिक दोनों क्षेत्रों में सफल हो सकें।
                  </p>
                </div>
              </div>
            </div>

            {/* Lottie Animation (Visual Anchor) */}
            <div className="flex justify-center lg:justify-end items-center">
              <div className="w-full max-w-md lg:max-w-lg">
                <Lottie animationData={learning} loop={true} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 
          VISION & MISSION SECTION 
          Lottie: Booksstack
      ==================== */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white " id="vision-mission">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Lottie Sidebar */}
            <div className="lg:col-span-4 flex items-center justify-center order-2 lg:order-1">
              <div className="w-3/4 lg:w-full">
                <Lottie animationData={Booksstack} loop={true} />
              </div>
            </div>

            {/* Content Area */}
            <div className="lg:col-span-8 order-1 lg:order-2 space-y-12">
              {/* Vision Block */}
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                <h2 className="text-2xl font-bold text-blue-900 mb-4 border-b pb-2">
                  Vision & Mission
                </h2>

                <div className="mb-6">
                  <h3 className="font-bold text-lg text-teal-700">Vision</h3>
                  <p className="text-gray-700 italic mb-2">
                    To become a leading open university recognized for academic
                    excellence, innovation, and inclusive education, fostering
                    knowledgeable, skilled, and socially responsible citizens.
                  </p>
                  <h3 className="font-bold text-lg text-teal-700 mt-4">
                    दृष्टि (Vision)
                  </h3>
                  <p className="text-gray-700">
                    समावेशी, नवाचारी और गुणवत्तापूर्ण शिक्षा के माध्यम से एक
                    अग्रणी मुक्त विश्वविद्यालय बनना, जो ज्ञानवान, कुशल और जिम्मेदार
                    नागरिकों का निर्माण करे।
                  </p>
                </div>
              </div>

              {/* Mission Block */}
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                <h2 className="text-2xl font-bold text-blue-900 mb-4 border-b pb-2">
                  Mission / मिशन
                </h2>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* English Mission */}
                  <ul className="list-disc list-inside space-y-2 text-gray-700 text-sm">
                    <li>
                      To provide affordable and flexible education opportunities
                      to learners across all regions
                    </li>
                    <li>
                      To promote lifelong learning through open and distance
                      education
                    </li>
                    <li>
                      To integrate technology-enabled learning systems for
                      effective knowledge delivery
                    </li>
                    <li>
                      To design industry-oriented and skill-based academic
                      programs
                    </li>
                    <li>
                      To encourage research, innovation, and ethical values in
                      education
                    </li>
                  </ul>

                  {/* Hindi Mission */}
                  <ul className="list-disc list-inside space-y-2 text-gray-700 text-sm bg-gray-50 p-4 rounded-lg">
                    <li>
                      सभी वर्गों के विद्यार्थियों के लिए किफायती एवं सुलभ शिक्षा
                      प्रदान करना
                    </li>
                    <li>
                      ओपन एवं डिस्टेंस लर्निंग के माध्यम से आजीवन शिक्षा को
                      बढ़ावा देना
                    </li>
                    <li>तकनीक आधारित शिक्षण प्रणाली को सशक्त बनाना</li>
                    <li>
                      कौशल विकास एवं उद्योग-आधारित पाठ्यक्रमों का संचालन करना
                    </li>
                    <li>
                      अनुसंधान, नवाचार एवं नैतिक मूल्यों को प्रोत्साहित करना
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 
          RULES & REGULATIONS SECTION 
          (Clean Layout - No Heavy Lottie to ensure readability)
      ==================== */}
      <section className="py-20 rounded-lg bg-blue-900 text-white m-5 "  id="rules-regulations">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-2">
              Rules & Regulations
            </h2>
            <h3 className="text-xl text-blue-200">नियम एवं विनियम</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="bg-blue-800 p-6 rounded-xl border border-blue-700">
              <h4 className="font-bold text-lg text-yellow-400 mb-2">
                Admission Policy / प्रवेश नीति
              </h4>
              <p className="text-sm opacity-90 mb-2">
                Admissions shall be granted based on eligibility criteria
                defined for each program, in accordance with university and
                regulatory guidelines.
              </p>
              <p className="text-sm opacity-80 border-t border-blue-600 pt-2">
                सभी पाठ्यक्रमों में प्रवेश विश्वविद्यालय द्वारा निर्धारित
                पात्रता मानदंडों के अनुसार दिया जाएगा।
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-blue-800 p-6 rounded-xl border border-blue-700">
              <h4 className="font-bold text-lg text-yellow-400 mb-2">
                Academic Discipline / शैक्षणिक अनुशासन
              </h4>
              <p className="text-sm opacity-90 mb-2">
                Students are expected to maintain discipline, ethical conduct,
                and respect for university policies at all times.
              </p>
              <p className="text-sm opacity-80 border-t border-blue-600 pt-2">
                प्रत्येक विद्यार्थी से अनुशासन, शिष्टाचार एवं विश्वविद्यालय के
                नियमों का पालन अपेक्षित है।
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-blue-800 p-6 rounded-xl border border-blue-700">
              <h4 className="font-bold text-lg text-yellow-400 mb-2">
                Attendance / उपस्थिति
              </h4>
              <p className="text-sm opacity-90 mb-2">
                Learners must actively participate in online sessions,
                assignments, and assessments as prescribed by the university.
              </p>
              <p className="text-sm opacity-80 border-t border-blue-600 pt-2">
                विद्यार्थियों को ऑनलाइन कक्षाओं, असाइनमेंट एवं शैक्षणिक
                गतिविधियों में सक्रिय रूप से भाग लेना अनिवार्य होगा।
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-blue-800 p-6 rounded-xl border border-blue-700">
              <h4 className="font-bold text-lg text-yellow-400 mb-2">
                Exams / परीक्षा एवं मूल्यांकन
              </h4>
              <p className="text-sm opacity-90 mb-2">
                Examinations shall be conducted through approved modes, and
                students must adhere to examination rules to ensure fairness and
                integrity.
              </p>
              <p className="text-sm opacity-80 border-t border-blue-600 pt-2">
                परीक्षाएँ विश्वविद्यालय द्वारा निर्धारित प्रक्रिया के अनुसार
                आयोजित की जाएँगी। परीक्षा नियमों का उल्लंघन दंडनीय होगा।
              </p>
            </div>

            {/* Card 5 */}
            <div className="bg-blue-800 p-6 rounded-xl border border-blue-700">
              <h4 className="font-bold text-lg text-yellow-400 mb-2">
                Digital Platforms / डिजिटल उपयोग
              </h4>
              <p className="text-sm opacity-90 mb-2">
                University learning management systems, portals, and digital
                resources must be used responsibly and solely for academic
                purposes.
              </p>
              <p className="text-sm opacity-80 border-t border-blue-600 pt-2">
                विश्वविद्यालय के पोर्टल एवं डिजिटल संसाधनों का उपयोग केवल
                शैक्षणिक उद्देश्यों के लिए किया जाएगा।
              </p>
            </div>

            {/* Card 6 */}
            <div className="bg-blue-800 p-6 rounded-xl border border-blue-700">
              <h4 className="font-bold text-lg text-yellow-400 mb-2">
                Code of Conduct / आचार संहिता
              </h4>
              <p className="text-sm opacity-90 mb-2">
                Any form of misconduct, misrepresentation, or violation of
                university rules may result in disciplinary action.
              </p>
              <p className="text-sm opacity-80 border-t border-blue-600 pt-2">
                किसी भी प्रकार की अनुशासनहीनता या गलत आचरण पर विश्वविद्यालय उचित
                कार्रवाई करने का अधिकार सुरक्षित रखता है।
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 
          INSTITUTE DEVELOPMENT SECTION 
          Lottie: Books
      ==================== */}
      
      <section className="py-20 bg-white" id="institutional-development-plan">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1 space-y-6">
              <div>
                <h2 className="text-3xl font-bold text-blue-900">
                  Institute Development
                </h2>
                <h3 className="text-xl text-blue-600 mb-4">संस्थान विकास</h3>
                <p className="text-gray-700 mb-4">
                  Anarya Open University is committed to continuous
                  institutional growth and academic development. The university
                  focuses on:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-700 font-medium pl-4 border-l-2 border-yellow-400">
                  <li>
                    Expansion of academic programs aligned with emerging
                    industry needs
                  </li>
                  <li>
                    Strengthening digital infrastructure and e-learning
                    platforms
                  </li>
                  <li>
                    Faculty development through training, research, and
                    innovation initiatives
                  </li>
                  <li>
                    Establishing collaborations with national and international
                    institutions
                  </li>
                  <li>
                    Enhancing student support services, career guidance, and
                    placement assistance
                  </li> 
                </ul>
                <p className="text-gray-600 italic mt-4 text-sm">
                  Through strategic planning and sustainable practices, Anarya
                  Open University strives to create a progressive learning
                  ecosystem that supports academic excellence and holistic
                  development.
                </p>
              </div>

              <div className="bg-gray-50 p-6 rounded-xl">
                <p className="text-gray-700 mb-4">
                  अनार्य मुक्त विश्वविद्यालय सतत विकास एवं शैक्षणिक उत्कृष्टता के
                  लिए प्रतिबद्ध है। विश्वविद्यालय निम्नलिखित क्षेत्रों में
                  निरंतर कार्य कर रहा है:
                </p>
                <ul className="list-disc list-inside space-y-1 text-gray-700 pl-4 border-l-2 border-yellow-400">
                  <li>नए एवं रोजगारोन्मुख पाठ्यक्रमों का विकास</li>
                  <li>
                    डिजिटल इंफ्रास्ट्रक्चर एवं ई-लर्निंग सुविधाओं का विस्तार
                  </li>
                  <li>फैकल्टी विकास एवं प्रशिक्षण कार्यक्रम</li>
                  <li>राष्ट्रीय एवं अंतरराष्ट्रीय संस्थानों के साथ सहयोग</li>
                  <li>
                    विद्यार्थी सहायता, करियर मार्गदर्शन एवं प्लेसमेंट सेवाओं का
                    सुदृढ़ीकरण
                  </li>
                </ul>
                <p className="text-gray-600 italic mt-4 text-sm">
                  अनार्य मुक्त विश्वविद्यालय का उद्देश्य एक ऐसा आधुनिक शैक्षणिक
                  वातावरण तैयार करना है, जो विद्यार्थियों के सर्वांगीण विकास में
                  सहायक हो।
                </p>
              </div>
            </div>

            {/* Right Side Lottie */}
            <div className="flex-1 flex justify-center">
              <div className="w-full max-w-sm">
                <Lottie animationData={Books} loop={true} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUniversity;
