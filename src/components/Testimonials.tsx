import { Star } from 'lucide-react';

interface Testimonial {
  name: string;
  role: string;
  company: string;
  text: string;
  achievement: string;
}

export default function Testimonials() {
  const testimonials: Testimonial[] = [
    {
      name: 'Arjun Sharma',
      role: 'Software Engineer',
      company: 'Microsoft',
      text: 'The resume builder helped me create an ATS-optimized resume that actually got through the automated filters. I got interview calls within 2 weeks!',
      achievement: 'Got 5 interview calls in 2 weeks'
    },
    {
      name: 'Priya Desai',
      role: 'Product Designer',
      company: 'Google',
      text: 'My portfolio showcase made all the difference. Recruiters actually visited my portfolio before reaching out. Best decision ever!',
      achievement: 'Got inbound recruiter interest'
    },
    {
      name: 'Rahul Patel',
      role: 'Data Analyst',
      company: 'Amazon',
      text: 'No sign-up hassle, instant tools, and zero cost. This is exactly what freshers need. My resume now passes every ATS check.',
      achievement: 'Landed 2 internship offers'
    },
    {
      name: 'Neha Gupta',
      role: 'Frontend Developer',
      company: 'Flipkart',
      text: 'The portfolio maker gave me professional-grade templates that I could customize instantly. I looked like a seasoned pro.',
      achievement: 'Impressed 3 hiring managers'
    }
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Freshers Are Getting Results
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            See how students like you landed their dream roles using our tools
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border border-slate-100 hover:border-blue-200 group"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-bold text-slate-900">{testimonial.name}</h4>
                  <p className="text-sm text-slate-600">{testimonial.role} at {testimonial.company}</p>
                </div>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
              </div>

              <p className="text-slate-700 mb-4 leading-relaxed">
                "{testimonial.text}"
              </p>

              <div className="pt-4 border-t border-slate-100">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-sm font-semibold">
                  {testimonial.achievement}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-slate-600 text-lg">
            Ready to join them?
            <span className="block font-semibold text-slate-900 mt-2">Start building your career assets today</span>
          </p>
        </div>
      </div>
    </section>
  );
}
