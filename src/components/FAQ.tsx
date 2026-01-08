import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      question: 'What\'s the difference between a resume and portfolio?',
      answer: 'A resume is a concise document highlighting your skills, experience, and achievements - perfect for job applications. A portfolio showcases your actual projects, code, and creative work - perfect for demonstrating what you can do. Most freshers benefit from both!'
    },
    {
      question: 'Which should I build first?',
      answer: 'If you\'re actively applying to jobs, start with a resume. If you want to build your personal brand and have projects to showcase, start with a portfolio. Ideally, build both - they complement each other and increase your chances of getting noticed.'
    },
    {
      question: 'Are these tools really free?',
      answer: 'Yes! Both the Resume Builder and Portfolio Maker are 100% free forever. No hidden charges, no premium versions, no "freemium" nonsense. We believe freshers deserve free access to professional tools.'
    },
    {
      question: 'Do I need to sign up or login?',
      answer: 'Nope! Both tools work without any sign-up. Just click, start building, and export instantly. We keep it simple so you can focus on what matters - creating your professional presence.'
    },
    {
      question: 'Are the resumes ATS-friendly?',
      answer: 'Yes! All resume templates are optimized to pass Applicant Tracking Systems (ATS). This means your resume won\'t get filtered out by automated systems and will actually reach recruiters.'
    },
    {
      question: 'Can I customize the templates?',
      answer: 'Both tools offer plenty of customization options. You can change colors, fonts, content, and layouts to match your style while maintaining professionalism. The tools handle the technical details so you just focus on showcasing yourself.'
    }
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-emerald-50">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-slate-600">
            Everything you need to know about getting started
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-slate-100 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors duration-200"
              >
                <h3 className="text-left font-semibold text-slate-900">
                  {faq.question}
                </h3>
                <ChevronDown
                  className={`w-5 h-5 text-slate-600 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="px-6 pb-4 pt-0 border-t border-slate-100 animate-in fade-in slide-in-from-top-2 duration-200">
                  <p className="text-slate-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-block bg-white rounded-xl p-6 shadow-md border border-slate-100">
            <p className="text-slate-600 mb-4">
              Still have questions?
            </p>
            <p className="text-sm text-slate-500">
              Just dive in and start building - both tools are intuitive and will guide you through every step.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
