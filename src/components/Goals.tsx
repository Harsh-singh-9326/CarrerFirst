import { FileText, Globe, Briefcase, ArrowRight } from 'lucide-react';

interface GoalsProps {
  selectedGoal: string | null;
  setSelectedGoal: (goal: string | null) => void;
}

interface GoalCard {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  tool: string;
  redirectUrl: string;
  buttonText: string;
  gradient: string;
}

export default function Goals({ selectedGoal, setSelectedGoal }: GoalsProps) {
  const goals: GoalCard[] = [
    {
      id: 'resume',
      icon: <FileText className="w-8 h-8" />,
      title: 'Apply for Jobs & Internships',
      description: 'Create an ATS-friendly resume that passes automated filters and gets you interview calls.',
      tool: 'Resume Builder',
      redirectUrl: 'https://stream-cv-kzem.vercel.app/',
      buttonText: 'Build My Resume',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'portfolio',
      icon: <Globe className="w-8 h-8" />,
      title: 'Build Personal Brand',
      description: 'Showcase your projects, skills, and achievements with a professional portfolio website.',
      tool: 'Portfolio Maker',
      redirectUrl: 'https://canvas-cv.vercel.app/',
      buttonText: 'Create Portfolio',
      gradient: 'from-emerald-500 to-teal-500'
    }
  ];

  const handleRedirect = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            What's Your Goal Today?
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Choose your focus and we'll guide you to the perfect tool to achieve it
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {goals.map((goal) => (
            <div
              key={goal.id}
              className={`relative group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer border-2 ${
                selectedGoal === goal.id
                  ? 'border-blue-500 scale-[1.02]'
                  : 'border-transparent hover:border-blue-200'
              }`}
              onClick={() => setSelectedGoal(goal.id)}
            >
              <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${goal.gradient} text-white mb-4 shadow-md`}>
                {goal.icon}
              </div>

              <h3 className="text-2xl font-bold text-slate-900 mb-3">
                {goal.title}
              </h3>

              <p className="text-slate-600 mb-6 leading-relaxed">
                {goal.description}
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <div>
                  <span className="text-sm text-slate-500">Recommended Tool</span>
                  <p className="font-semibold text-slate-900">{goal.tool}</p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRedirect(goal.redirectUrl);
                  }}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r ${goal.gradient} hover:shadow-lg transition-all duration-300 hover:scale-105`}
                >
                  {goal.buttonText}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {selectedGoal === goal.id && (
                <div className="absolute -top-1 -right-1 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-2xl p-8 text-center shadow-xl">
          <Briefcase className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-white mb-3">
            Not Sure Where to Start?
          </h3>
          <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
            Start with a resume if you're actively applying. Build a portfolio if you want to stand out with projects and showcase your skills beyond a traditional resume.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => handleRedirect('https://stream-cv-kzem.vercel.app/')}
              className="px-6 py-3 bg-white text-slate-900 rounded-xl font-semibold hover:bg-slate-100 transition-all duration-300 hover:scale-105"
            >
              Start with Resume
            </button>
            <button
              onClick={() => handleRedirect('https://canvas-cv.vercel.app/')}
              className="px-6 py-3 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition-all duration-300 hover:scale-105"
            >
              Start with Portfolio
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
