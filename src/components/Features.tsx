import { CheckCircle, Zap, Shield, Rocket } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Instant Access',
      description: 'No sign-ups, no waiting. Start building your career assets immediately.'
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: 'ATS-Optimized',
      description: 'Resumes designed to pass Applicant Tracking Systems and reach recruiters.'
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Professional Quality',
      description: 'Industry-standard templates trusted by thousands of successful candidates.'
    },
    {
      icon: <Rocket className="w-6 h-6" />,
      title: 'Stand Out',
      description: 'Make a lasting impression with polished resumes and portfolios.'
    }
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white/60 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Why Freshers Choose Us
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            We eliminate the confusion and help you take action instantly
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border border-slate-100 hover:border-blue-200"
            >
              <div className="inline-flex p-3 rounded-lg bg-gradient-to-br from-blue-100 to-emerald-100 text-blue-600 mb-4">
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-block bg-gradient-to-r from-blue-50 to-emerald-50 rounded-2xl p-8 border border-blue-100">
            <p className="text-lg font-semibold text-slate-900 mb-2">
              Join thousands of freshers who landed their dream jobs
            </p>
            <p className="text-slate-600">
              Your career starts with the right presentation
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
