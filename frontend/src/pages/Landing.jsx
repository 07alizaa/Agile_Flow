import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Layout, Columns3, CreditCard, Move, Calendar, CheckSquare, LogIn, UserPlus } from 'lucide-react';

export const Landing = () => {
  const features = [
    {
      icon: Layout,
      title: 'Boards',
      description: 'Create boards for different projects',
      gradient: 'from-coral to-rose',
      color: 'bg-gradient-to-br from-coral to-rose'
    },
    {
      icon: Columns3,
      title: 'Columns',
      description: 'To Do, In Progress, Done - organize visually',
      gradient: 'from-sunset to-coral',
      color: 'bg-gradient-to-br from-sunset to-coral'
    },
    {
      icon: CreditCard,
      title: 'Cards',
      description: 'Each task is a card with title and description',
      gradient: 'from-rose to-burgundy',
      color: 'bg-gradient-to-br from-rose to-burgundy'
    },
    {
      icon: Move,
      title: 'Drag & Drop',
      description: 'Move tasks between columns easily',
      gradient: 'from-coral to-sunset',
      color: 'bg-gradient-to-br from-coral to-sunset'
    },
    {
      icon: Calendar,
      title: 'Due Dates',
      description: 'Set deadlines and track progress',
      gradient: 'from-burgundy to-rose',
      color: 'bg-gradient-to-br from-burgundy to-rose'
    },
    {
      icon: CheckSquare,
      title: 'Task Status',
      description: 'See work progress at a glance',
      gradient: 'from-sunset to-coral',
      color: 'bg-gradient-to-br from-sunset to-coral'
    }
  ];

  const steps = [
    { number: '01', title: 'Create board', description: 'Start a new project' },
    { number: '02', title: 'Add columns', description: 'To Do, In Progress, Done' },
    { number: '03', title: 'Add cards', description: 'Create tasks with details' },
    { number: '04', title: 'Move & track', description: 'Drag as work progresses' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream/30 via-white to-sunset/10">
      {/* Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-coral/10 to-rose/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 -left-40 w-80 h-80 bg-gradient-to-r from-sunset/10 to-coral/10 rounded-full blur-3xl"></div>
      </div>

      {/* Navigation */}
      <nav className="relative px-6 py-5">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-br from-coral to-rose rounded-xl flex items-center justify-center shadow-lg shadow-coral/20">
                  <Sparkles className="text-white" size={20} />
                </div>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-coral to-rose bg-clip-text text-transparent">Agile Flow</span>
            </div>
            
            <div className="flex items-center gap-4">
              <Link to="/login" className="text-sm font-medium text-slate-600 hover:text-coral transition-colors flex items-center gap-1">
                <LogIn size={16} />
                Sign in
              </Link>
              <Link 
                to="/register" 
                className="group relative px-5 py-2.5 bg-gradient-to-r from-coral to-rose text-white text-sm font-semibold rounded-xl hover:shadow-lg hover:shadow-coral/30 transition-all duration-300 flex items-center gap-2"
              >
                <UserPlus size={16} />
                Sign up
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={14} />
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section with Image on Right */}
      <section className="relative px-6 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cream to-sunset/20 rounded-full mb-6 border border-coral/20">
                <div className="w-2 h-2 bg-gradient-to-r from-coral to-rose rounded-full"></div>
                <span className="text-xs font-semibold bg-gradient-to-r from-coral to-rose bg-clip-text text-transparent">
                  Trello / Jira style, made simple
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
                <span className="text-slate-800">Boards, columns,</span>
                <br />
                <span className="bg-gradient-to-r from-coral via-rose to-burgundy bg-clip-text text-transparent">
                  and cards
                </span>
              </h1>
              
              <p className="text-base text-slate-600 mb-8 leading-relaxed max-w-md">
                Plan work visually, track progress clearly. For students, office teams, and personal projects.
              </p>

              {/* Simple CTA */}
              <div className="flex items-center gap-3">
                <Link
                  to="/register"
                  className="group relative px-6 py-3 bg-gradient-to-r from-coral to-rose text-white font-semibold rounded-xl hover:shadow-xl hover:shadow-coral/30 transition-all duration-300 flex items-center gap-2 text-sm"
                >
                  Create your first board
                  <ArrowRight className="group-hover:translate-x-1 transition-transform" size={16} />
                </Link>
                <Link
                  to="/demo"
                  className="px-6 py-3 bg-white/80 backdrop-blur-sm text-slate-700 font-semibold rounded-xl border-2 border-slate-200 hover:border-coral/30 hover:bg-cream/30 transition-all duration-300 text-sm"
                >
                  How it works
                </Link>
              </div>
            </div>

            {/* Right Image - Board Preview */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-coral/20 via-rose/20 to-burgundy/20 rounded-[32px] blur-2xl"></div>
              <div className="relative bg-gradient-to-br from-white to-cream/30 backdrop-blur-xl rounded-[32px] shadow-xl p-6 border border-white/60">
                {/* Window Controls */}
                <div className="flex gap-2 mb-6">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-sunset"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-coral"></div>
                </div>
                
                {/* Board Header */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 bg-gradient-to-r from-coral to-rose rounded-full"></div>
                  <span className="text-sm font-medium text-slate-700">Product Launch</span>
                </div>
                
                {/* Three Columns */}
                <div className="grid grid-cols-3 gap-3">
                  {['To Do', 'In Progress', 'Done'].map((column, idx) => (
                    <div key={idx} className="bg-white/70 rounded-xl p-3 border border-slate-200/70">
                      <div className="text-xs font-medium text-slate-500 mb-3">{column}</div>
                      <div className="space-y-2">
                        {idx === 0 && (
                          <>
                            <div className="text-xs bg-white p-2.5 rounded-lg border border-slate-100 shadow-sm">Design homepage</div>
                            <div className="text-xs bg-white p-2.5 rounded-lg border border-slate-100 shadow-sm">Write copy</div>
                          </>
                        )}
                        {idx === 1 && (
                          <div className="text-xs bg-white p-2.5 rounded-lg border border-slate-100 border-l-2 border-l-sunset shadow-sm">Review mockups</div>
                        )}
                        {idx === 2 && (
                          <div className="text-xs bg-white p-2.5 rounded-lg border border-slate-100 line-through text-slate-400 shadow-sm">Setup repo</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="relative px-6 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-slate-800 mb-2">
              How it
              <span className="bg-gradient-to-r from-coral to-rose bg-clip-text text-transparent"> works</span>
            </h2>
            <p className="text-sm text-slate-600">Four simple steps to get started</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {steps.map((step) => (
              <div key={step.number} className="text-center group">
                <div className="w-12 h-12 mx-auto bg-gradient-to-br from-coral/10 to-rose/10 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <span className="text-lg font-bold bg-gradient-to-r from-coral to-rose bg-clip-text text-transparent">{step.number}</span>
                </div>
                <div className="text-sm font-semibold text-slate-700 mb-1">{step.title}</div>
                <div className="text-xs text-slate-500">{step.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="relative px-6 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-slate-800 mb-2">
              Everything you
              <span className="bg-gradient-to-r from-coral to-rose bg-clip-text text-transparent"> need</span>
            </h2>
            <p className="text-sm text-slate-600">Simple features for modern teams</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="group relative bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-slate-200/50 hover:border-transparent transition-all duration-300 hover:shadow-xl"
              >
                <div className={`absolute inset-0 ${feature.color} rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                
                <div className={`relative w-12 h-12 ${feature.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-md`}>
                  <feature.icon className="text-white" size={20} />
                </div>
                
                <h3 className="text-base font-bold text-slate-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Simple CTA */}
      <section className="relative px-6 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-gradient-to-br from-coral/5 via-rose/5 to-burgundy/5 rounded-3xl p-10 border border-coral/10">
            <h2 className="text-2xl font-bold text-slate-800 mb-2">
              Start organizing your work
            </h2>
            <p className="text-sm text-slate-600 mb-6">
              For students, office teams, and personal projects
            </p>
            
            <Link
              to="/register"
              className="group inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-coral to-rose text-white font-semibold rounded-xl hover:shadow-xl hover:shadow-coral/30 transition-all duration-300 text-sm"
            >
              Create free account
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={16} />
            </Link>
            
            <p className="text-xs text-slate-400 mt-4">
              Max 20 boards • 6 columns per board • 50 tasks per column
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative px-6 py-6 border-t border-coral/10 bg-white/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-gradient-to-br from-coral to-rose rounded-lg flex items-center justify-center shadow-sm">
                <Sparkles className="text-white" size={14} />
              </div>
              <span className="text-sm font-bold bg-gradient-to-r from-coral to-rose bg-clip-text text-transparent">TaskFlow</span>
            </div>
            
            <div className="flex items-center gap-6">
              <Link to="/privacy" className="text-xs text-slate-500 hover:text-coral transition-colors">
                Privacy
              </Link>
              <Link to="/terms" className="text-xs text-slate-500 hover:text-coral transition-colors">
                Terms
              </Link>
              <Link to="/contact" className="text-xs text-slate-500 hover:text-coral transition-colors">
                Contact
              </Link>
            </div>
            
            <div className="text-xs text-slate-400">
              © 2024 TaskFlow
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};