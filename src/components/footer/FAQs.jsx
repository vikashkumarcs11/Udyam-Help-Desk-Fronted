import React, { useState } from 'react';

const FAQs = () => {
  const [openStates, setOpenStates] = useState(Array(10).fill(false));

  const toggleFaq = (index) => {
    setOpenStates((prev) => {
      const newStates = [...prev];
      newStates[index] = !newStates[index];
      return newStates;
    });
  };

  const faqs = [
    {
      question: "What is open/distance learning?",
      answer: "It is a flexible, non-campus-based education system that allows students to study remotely, usually through a combination of online resources, printed materials, and occasionally, local study centers."
    },
    {
      question: "How do I apply?",
      answer: "Registration is generally online. It involves creating an account, selecting a program, filling out personal details, and uploading necessary documents."
    },
    {
      question: "Are Open University degrees valid?",
      answer: "Yes, if the university is recognized by national bodies (e.g., UGC in India), degrees are fully valid for jobs and further studies."
    },
    {
      question: "How are classes/exams held?",
      answer: "Study is self-paced. Exams are held at designated centers or, sometimes, online."
    },
    {
      question: "Is there support available?",
      answer: "Yes, students receive support through online tutors, forums, and sometimes study materials."
    },
    {
      question: "Can I study at another university simultaneously?",
      answer: "No, you are generally required to be registered only with the Open University."
    },
    {
      question: "What if I forget my login?",
      answer: "Most systems have a \"forgot password\" or \"reset password\" link on their student portal (e.g., OUCU)."
    },
    {
      question: "What if I fail a module?",
      answer: "If a resit/resubmission is not passed, you may need to study the module again, possibly at a reduced fee."
    },
    {
      question: "Are there any in-person requirements?",
      answer: "While mostly remote, some specialized courses (like MBAs) may require short, in-person residential schools, often with online alternatives."
    },
    {
      question: "What is the student community like?",
      answer: "Students automatically belong to a student association and can engage in various clubs."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Anarya Open University offers flexible, distance-learning programs allowing students to study from
            home using online or print materials, catering to diverse, often working, populations. Degrees are
            typically accredited, similar to traditional universities. Key aspects include flexible schedules,
            online student support, and specific examination methods.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="p-8 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900">
              Common FAQs for Anarya Open University
            </h2>
          </div>

          <div className="divide-y divide-gray-200">
            {faqs.map((faq, index) => (
              <div key={index}>
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-8 py-6 text-left flex justify-between items-start hover:bg-gray-50 transition-colors duration-200 focus:outline-none focus:bg-gray-50"
                  aria-expanded={openStates[index]}
                >
                  <span className="text-lg font-semibold text-gray-900 pr-8">
                    {faq.question}
                  </span>
                  <span
                    className={`text-3xl text-gray-400 transition-transform duration-300 ease-in-out ${
                      openStates[index] ? 'rotate-45' : ''
                    }`}
                  >
                    +
                  </span>
                </button>

                {/* Answer with smooth height transition */}
                <div
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    openStates[index] ? 'max-h-[1000px]' : 'max-h-0'
                  }`}
                >
                  <div className="px-8 pb-8">
                    <p className="text-base text-gray-700 leading-7">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQs;