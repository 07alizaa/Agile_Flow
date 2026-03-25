import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Layout, Columns, CheckSquare, Target, Youtube, Link2, BookOpen } from 'lucide-react';

export const Landing = () => {
  const features = [
    {
      icon: Layout,
      title: 'Boards',
      description: 'Create boards for different projects',
      color: 'from-coral to-rose',
      bg: 'bg-gradient-to-br from-coral/20 to-rose/20',
      iconBg: 'bg-gradient-to-br from-coral to-rose'
    },
    {
      icon: Columns,
      title: 'Columns',
      description: 'To Do, In Progress, Done - organize visually',
      color: 'from-sunset to-coral',
      bg: 'bg-gradient-to-br from-sunset/20 to-coral/20',
      iconBg: 'bg-gradient-to-br from-sunset to-coral'
    },
    {
      icon: CheckSquare,
      title: 'Cards',
      description: 'Each task is a card with title and description',
      color: 'from-rose to-burgundy',
      bg: 'bg-gradient-to-br from-rose/20 to-burgundy/20',
      iconBg: 'bg-gradient-to-br from-rose to-burgundy'
    }
  ];

  const uniqueFeatures = [
    {
      icon: Youtube,
      title: 'Attach YouTube links',
      description: 'Add video tutorials and lectures directly to your tasks',
      color: 'from-coral to-rose'
    },
    {
      icon: Link2,
      title: 'Save web links',
      description: 'Attach articles, documentation, and resources',
      color: 'from-sunset to-coral'
    },
    {
      icon: BookOpen,
      title: 'Learning mode',
      description: 'Turn tasks into study notes with attached materials',
      color: 'from-rose to-burgundy'
    }
  ];

  const steps = [
    { 
      step: '1', 
      title: 'Create board', 
      desc: 'Start a new project',
      color: 'from-coral to-rose'
    },
    { 
      step: '2', 
      title: 'Add columns', 
      desc: 'To Do, In Progress, Done',
      color: 'from-sunset to-coral'
    },
    { 
      step: '3', 
      title: 'Create cards', 
      desc: 'Add tasks with YouTube or web links',
      color: 'from-rose to-burgundy'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-50 via-white to-brand-100/30">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-r from-coral/10 to-rose/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 -left-40 w-96 h-96 bg-gradient-to-r from-sunset/10 to-coral/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 right-1/3 w-80 h-80 bg-gradient-to-r from-rose/10 to-burgundy/10 rounded-full blur-3xl"></div>
      </div>

      {/* Simple Navigation */}
      <nav className="relative px-6 md:px-10 py-5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-coral via-rose to-burgundy rounded-xl flex items-center justify-center shadow-lg shadow-rose/20">
              <Sparkles className="text-white" size={20} />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-coral via-rose to-burgundy bg-clip-text text-transparent">
              Agile Flow
            </span>
          </div>
          
          <div className="flex items-center gap-4">
            <Link to="/login" className="text-sm text-brand-600 hover:text-coral font-medium transition-colors">
              Log in
            </Link>
            <Link 
              to="/register" 
              className="text-sm bg-gradient-to-r from-coral via-rose to-burgundy text-white px-5 py-2 rounded-xl font-medium hover:shadow-lg hover:shadow-rose/30 transition-all"
            >
              Sign up
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative px-6 md:px-10 py-12 md:py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-coral/10 via-rose/10 to-burgundy/10 rounded-full mb-6 border border-coral/20">
                <div className="w-2 h-2 bg-gradient-to-r from-coral to-rose rounded-full animate-pulse"></div>
                <span className="text-sm font-medium bg-gradient-to-r from-coral via-rose to-burgundy bg-clip-text text-transparent">
                  ✦ Study & work, all in one place
                </span>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold mb-4 leading-tight">
                <span className="text-brand-800">Boards, columns,</span>
                <br />
                <span className="bg-gradient-to-r from-coral via-rose to-burgundy bg-clip-text text-transparent">
                  and cards
                </span>
              </h1>
              
              <p className="text-lg text-brand-600/90 mb-8 max-w-md">
                Organize projects and studies. Attach YouTube videos or web links to your tasks for easy learning.
              </p>

              <div className="flex items-center gap-4 mb-8">
                <Link
                  to="/register"
                  className="group px-6 py-3 bg-gradient-to-r from-coral via-rose to-burgundy text-white font-medium rounded-xl hover:shadow-xl hover:shadow-rose/30 transition-all flex items-center gap-2"
                >
                  Get started
                  <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
                </Link>
                <Link
                  to="/register"
                  className="px-6 py-3 text-brand-700 font-medium rounded-xl border-2 border-brand-200 hover:border-coral/30 hover:bg-brand-50 transition-all"
                >
                  Sign up
                </Link>
              </div>

              {/* Simple stats with gradient backgrounds */}
              <div className="flex items-center gap-6">
                <div className="bg-gradient-to-br from-coral/10 to-rose/10 px-4 py-2 rounded-xl">
                  <div className="text-2xl font-bold bg-gradient-to-r from-coral to-rose bg-clip-text text-transparent">3</div>
                  <div className="text-sm text-brand-600">max boards</div>
                </div>
                <div className="w-px h-10 bg-gradient-to-b from-transparent via-brand-200 to-transparent"></div>
                <div className="bg-gradient-to-br from-sunset/10 to-coral/10 px-4 py-2 rounded-xl">
                  <div className="text-2xl font-bold bg-gradient-to-r from-sunset to-coral bg-clip-text text-transparent">5</div>
                  <div className="text-sm text-brand-600">columns per board</div>
                </div>
                <div className="w-px h-10 bg-gradient-to-b from-transparent via-brand-200 to-transparent"></div>
                <div className="bg-gradient-to-br from-rose/10 to-burgundy/10 px-4 py-2 rounded-xl">
                  <div className="text-2xl font-bold bg-gradient-to-r from-rose to-burgundy bg-clip-text text-transparent">10</div>
                  <div className="text-sm text-brand-600">tasks per column</div>
                </div>
              </div>
            </div>

            {/* Right Image - Clean Unsplash image only */}
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-coral via-rose to-burgundy rounded-3xl blur-xl opacity-30"></div>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-white/50">
                <img 
                  src="https://i.pinimg.com/736x/a6/7d/cb/a67dcb519918aabc10e1c16f486e14b1.jpg" 
                  alt="Team collaborating on project"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-900/20 via-transparent to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Unique Feature Highlight - YouTube & Web Links */}
      <section className="relative px-6 md:px-10 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-rose/10 to-burgundy/10 rounded-full mb-4">
              <Youtube className="text-rose" size={18} />
              <span className="text-sm font-medium text-rose">✨ Unique feature</span>
            </div>
            <h2 className="text-3xl font-bold text-brand-800 mb-2">Attach learning materials</h2>
            <p className="text-lg text-brand-600">Turn tasks into study notes with YouTube videos and web links</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {uniqueFeatures.map((feature, i) => (
              <div 
                key={i} 
                className="group relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-brand-100 overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="text-white" size={24} />
                </div>
                <h3 className="text-xl font-semibold text-brand-800 mb-2">{feature.title}</h3>
                <p className="text-brand-600">{feature.description}</p>
                
                {/* Example pill */}
                <div className="mt-4 flex items-center gap-2">
                  <div className="text-xs bg-brand-100 text-brand-600 px-2 py-1 rounded-full">
                    {i === 0 && '📺 Watch later'}
                    {i === 1 && '🔗 Save for reference'}
                    {i === 2 && '📚 Study mode'}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Example usage */}
          <div className="mt-12 bg-gradient-to-r from-coral/5 via-rose/5 to-burgundy/5 rounded-2xl p-6 border border-rose/10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-coral to-rose rounded-lg flex items-center justify-center">
                <BookOpen className="text-white" size={16} />
              </div>
              <h3 className="font-semibold text-brand-800">How students use it</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 bg-gradient-to-r from-coral to-rose rounded-full flex items-center justify-center text-white text-xs mt-0.5">1</div>
                <div>
                  <p className="text-sm font-medium text-brand-800">Create a "Study" board</p>
                  <p className="text-xs text-brand-500">For each subject or course</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 bg-gradient-to-r from-sunset to-coral rounded-full flex items-center justify-center text-white text-xs mt-0.5">2</div>
                <div>
                  <p className="text-sm font-medium text-brand-800">Add tasks with YouTube links</p>
                  <p className="text-xs text-brand-500">Attach video tutorials to review later</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 bg-gradient-to-r from-rose to-burgundy rounded-full flex items-center justify-center text-white text-xs mt-0.5">3</div>
                <div>
                  <p className="text-sm font-medium text-brand-800">Save web resources</p>
                  <p className="text-xs text-brand-500">Articles, docs, and reference links</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 bg-gradient-to-r from-coral to-burgundy rounded-full flex items-center justify-center text-white text-xs mt-0.5">4</div>
                <div>
                  <p className="text-sm font-medium text-brand-800">Track your progress</p>
                  <p className="text-xs text-brand-500">Move cards as you complete each topic</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="relative px-6 md:px-10 py-16 bg-gradient-to-b from-brand-50/50 to-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-brand-800 mb-2">Simple features,</h2>
            <p className="text-lg bg-gradient-to-r from-coral via-rose to-burgundy bg-clip-text text-transparent font-medium">
              just what you need
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <div 
                key={i} 
                className={`group relative bg-gradient-to-br from-white to-brand-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-brand-100 hover:border-transparent`}
              >
                <div className={`absolute inset-0 ${feature.bg} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                <div className="relative">
                  <div className={`w-14 h-14 ${feature.iconBg} rounded-xl flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="text-white" size={24} />
                  </div>
                  <h3 className="text-xl font-semibold text-brand-800 mb-2">{feature.title}</h3>
                  <p className="text-brand-600">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="relative px-6 md:px-10 py-16">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-brand-800 mb-2">Get started in minutes</h2>
            <p className="text-lg bg-gradient-to-r from-sunset via-coral to-rose bg-clip-text text-transparent font-medium">
              Three simple steps
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((item, i) => (
              <div key={i} className="relative text-center group">
                <div className="absolute inset-0 bg-gradient-to-r from-brand-100 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -m-4"></div>
                <div className="relative">
                  <div className={`w-16 h-16 mx-auto bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center text-white font-bold text-2xl mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    {item.step}
                  </div>
                  <h3 className="text-xl font-semibold text-brand-800 mb-2">{item.title}</h3>
                  <p className="text-brand-600">{item.desc}</p>
                  
                  {/* Connector line */}
                  {i < steps.length - 1 && (
                    <div className="hidden md:block absolute top-8 -right-4 w-8 h-0.5 bg-gradient-to-r from-coral/50 to-rose/50"></div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative px-6 md:px-10 py-16">
        <div className="max-w-3xl mx-auto text-center">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-coral via-rose to-burgundy rounded-3xl blur-xl opacity-30"></div>
            <div className="relative bg-gradient-to-br from-coral via-rose to-burgundy rounded-3xl p-12 shadow-2xl">
              <h2 className="text-3xl font-bold text-white mb-2">Start organizing your work</h2>
              <p className="text-white/90 text-lg mb-6">Free • No credit card needed</p>
              
              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-coral font-medium rounded-xl hover:shadow-xl hover:shadow-white/30 transition-all text-lg group"
              >
                Create free account
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
              
              <p className="text-white/80 text-sm mt-6">
                Max 3 boards • 5 columns per board • 10 tasks per column
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative px-6 md:px-10 py-8 border-t border-brand-100 bg-gradient-to-b from-white to-brand-50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-coral via-rose to-burgundy rounded-lg flex items-center justify-center shadow-md">
              <Sparkles className="text-white" size={14} />
            </div>
            <span className="text-sm font-medium bg-gradient-to-r from-coral to-rose bg-clip-text text-transparent">Agile Flow</span>
          </div>
          <div className="flex gap-6">
            <Link to="/privacy" className="text-sm text-brand-500 hover:text-coral transition-colors">Privacy</Link>
            <Link to="/terms" className="text-sm text-brand-500 hover:text-rose transition-colors">Terms</Link>
            <Link to="/contact" className="text-sm text-brand-500 hover:text-burgundy transition-colors">Contact</Link>
          </div>
          <div className="text-sm text-brand-400">© 2026 Agile Flow</div>
        </div>
      </footer>
    </div>
  );
};