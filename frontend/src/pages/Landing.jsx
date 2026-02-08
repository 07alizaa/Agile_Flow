import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Users, Layout, Zap, Sparkles, Heart, Star, ChevronRight, Plus, Target, Clock, TrendingUp, Shield, Globe, Play } from 'lucide-react';

export const Landing = () => {
  const features = [
    {
      icon: Layout,
      title: 'Visual Boards',
      description: 'Drag-and-drop interface with stunning visual organization using your brand colors',
      gradient: 'from-coral to-rose',
      color: 'bg-gradient-to-br from-coral to-rose'
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Real-time collaboration with comments and mentions for seamless teamwork',
      gradient: 'from-sunset to-coral',
      color: 'bg-gradient-to-br from-sunset to-coral'
    },
    {
      icon: Zap,
      title: 'Smart Automation',
      description: 'Automate repetitive tasks with custom workflows and triggers',
      gradient: 'from-rose to-burgundy',
      color: 'bg-gradient-to-br from-rose to-burgundy'
    },
    {
      icon: Shield,
      title: 'Secure Workspace',
      description: 'Enterprise-grade security to keep your projects protected',
      gradient: 'from-coral to-sunset',
      color: 'bg-gradient-to-br from-coral to-sunset'
    },
    {
      icon: Target,
      title: 'Goal Tracking',
      description: 'Set and track goals with beautiful progress indicators',
      gradient: 'from-burgundy to-rose',
      color: 'bg-gradient-to-br from-burgundy to-rose'
    },
    {
      icon: Globe,
      title: 'Global Access',
      description: 'Access your projects from anywhere, on any device',
      gradient: 'from-sunset/80 to-coral',
      color: 'bg-gradient-to-br from-sunset/80 to-coral'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Product Manager @ TechCorp',
      content: 'Agile Flow transformed how our remote team collaborates. Productivity is up 40%!',
      avatar: 'SC',
      color: 'from-coral to-rose'
    },
    {
      name: 'Marcus Johnson',
      role: 'Startup Founder',
      content: 'The beautiful interface and powerful features made project management a breeze.',
      avatar: 'MJ',
      color: 'from-sunset to-coral'
    },
    {
      name: 'Alex Rivera',
      role: 'Engineering Lead',
      content: 'Finally a tool that balances stunning design with powerful project tracking.',
      avatar: 'AR',
      color: 'from-rose to-burgundy'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream/30 via-white to-sunset/10 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-coral/20 to-rose/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 -left-40 w-80 h-80 bg-gradient-to-r from-sunset/20 to-coral/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 right-1/3 w-60 h-60 bg-gradient-to-r from-rose/20 to-burgundy/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 left-1/4 w-96 h-96 bg-gradient-to-r from-sunset/10 to-coral/10 rounded-full blur-3xl"></div>
      </div>

      {/* Navigation */}
      <nav className="relative px-6 py-5">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-coral to-rose rounded-2xl flex items-center justify-center shadow-lg shadow-coral/30">
                  <Sparkles className="text-white" size={26} />
                </div>
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-br from-sunset to-coral rounded-full border-2 border-white flex items-center justify-center">
                  <Plus className="text-white" size={10} />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold bg-gradient-to-r from-coral to-rose bg-clip-text text-transparent">Agile Flow</span>
                <span className="text-xs text-slate-600 font-medium">Project Management</span>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <Link to="/features" className="text-sm font-medium text-slate-700 hover:text-coral transition-colors hidden md:block">
                Features
              </Link>
              <Link to="/pricing" className="text-sm font-medium text-slate-700 hover:text-coral transition-colors hidden md:block">
                Pricing
              </Link>
              <Link to="/login" className="text-sm font-medium text-slate-700 hover:text-coral transition-colors">
                Sign In
              </Link>
              <Link to="/register" className="group relative px-6 py-3 bg-gradient-to-r from-coral to-rose text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-coral/30 transition-all duration-300">
                <span className="flex items-center gap-2">
                  Get Started
                  <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center">
            {/* Animated Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cream to-sunset/20 rounded-full mb-8 border border-coral/20 animate-pulse">
              <div className="w-2 h-2 bg-gradient-to-r from-coral to-rose rounded-full animate-ping"></div>
              <span className="text-sm font-semibold bg-gradient-to-r from-coral to-rose bg-clip-text text-transparent">
                Join 10,000+ teams worldwide
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="block text-slate-900">Project Management</span>
              <span className="block bg-gradient-to-r from-coral via-rose to-burgundy bg-clip-text text-transparent animate-gradient">
                Made Beautiful
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              The all-in-one platform to organize projects, collaborate with teams, and track progress with stunning visual tools.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
              <Link
                to="/register"
                className="group relative px-8 py-4 bg-gradient-to-r from-coral to-rose text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-coral/40 transition-all duration-300 flex items-center gap-3 text-lg"
              >
                <span>Start Free Trial</span>
                <ArrowRight className="group-hover:translate-x-2 transition-transform" size={22} />
                <div className="absolute -inset-1 bg-gradient-to-r from-coral to-rose rounded-xl blur opacity-30 group-hover:opacity-70 transition-opacity"></div>
              </Link>
              <Link
                to="/demo"
                className="px-8 py-4 bg-white/80 backdrop-blur-sm text-slate-700 font-semibold rounded-xl border-2 border-slate-200 hover:border-coral/30 hover:bg-cream/30 transition-all duration-300 text-lg shadow-lg"
              >
                <span className="flex items-center gap-2">
                  <Play className="text-coral" size={20} />
                  Watch Demo
                </span>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto mb-16">
              {[
                { value: '10K+', label: 'Active Teams', icon: Users },
                { value: '98%', label: 'Satisfaction', icon: Heart },
                { value: '40%', label: 'Productivity', icon: TrendingUp },
                { value: '24/7', label: 'Support', icon: Clock }
              ].map((stat, index) => (
                <div key={index} className="text-center p-4 rounded-2xl bg-white/50 backdrop-blur-sm border border-slate-200/50">
                  <div className="text-3xl font-bold bg-gradient-to-r from-coral to-rose bg-clip-text text-transparent mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-slate-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Dashboard Preview */}
          <div className="relative mt-20">
            <div className="absolute inset-0 bg-gradient-to-r from-coral/10 via-rose/10 to-burgundy/10 rounded-[40px] blur-3xl"></div>
            <div className="relative bg-gradient-to-br from-white to-cream/30 backdrop-blur-xl rounded-[40px] shadow-2xl p-8 border border-white/60 overflow-hidden">
              {/* Window Controls */}
              <div className="flex gap-2 mb-8">
                <div className="w-3 h-3 rounded-full bg-rose"></div>
                <div className="w-3 h-3 rounded-full bg-sunset"></div>
                <div className="w-3 h-3 rounded-full bg-coral"></div>
              </div>
              
              {/* Dashboard Content */}
              <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                  <div className="h-8 bg-gradient-to-r from-coral/20 to-coral/10 rounded-lg w-64 animate-pulse"></div>
                  <div className="h-10 bg-gradient-to-r from-coral to-rose rounded-xl w-32"></div>
                </div>
                
                {/* Kanban Board */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  {['Backlog', 'In Progress', 'In Review', 'Done'].map((column, i) => (
                    <div key={i} className="bg-white/70 rounded-2xl border border-slate-200/70 p-4">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <div className={`w-3 h-3 rounded-full ${
                            i === 0 ? 'bg-coral' : 
                            i === 1 ? 'bg-sunset' : 
                            i === 2 ? 'bg-rose' : 'bg-burgundy'
                          }`}></div>
                          <h3 className="font-semibold text-slate-800">{column}</h3>
                          <span className="bg-cream text-slate-700 text-xs px-2 py-1 rounded-full">3</span>
                        </div>
                        <Plus className="text-slate-400" size={18} />
                      </div>
                      <div className="space-y-3">
                        {[1, 2, 3].map((task) => (
                          <div key={task} className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex items-start justify-between mb-2">
                              <div className="h-4 bg-slate-200 rounded w-3/4 animate-pulse"></div>
                              <div className="flex gap-1">
                                <div className="w-6 h-6 bg-gradient-to-br from-coral/20 to-coral/10 rounded-full border border-coral/20"></div>
                                <div className="w-6 h-6 bg-gradient-to-br from-rose/20 to-rose/10 rounded-full border border-rose/20 -ml-2"></div>
                              </div>
                            </div>
                            <div className="flex items-center justify-between">
                              <div className="flex gap-2">
                                <div className="w-6 h-6 bg-gradient-to-br from-coral/20 to-coral/10 rounded-lg"></div>
                                <div className="w-6 h-6 bg-gradient-to-br from-sunset/20 to-sunset/10 rounded-lg"></div>
                              </div>
                              <div className="text-xs text-slate-500">2d</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Progress Bar */}
                <div className="pt-6 border-t border-slate-200/50">
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-sm font-medium text-slate-700">Project Progress</div>
                    <div className="text-sm font-semibold bg-gradient-to-r from-coral to-rose bg-clip-text text-transparent">65%</div>
                  </div>
                  <div className="h-2 bg-cream rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-coral to-rose rounded-full w-2/3"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="relative py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Everything you need in
              <span className="block bg-gradient-to-r from-coral via-rose to-burgundy bg-clip-text text-transparent">
                one beautiful platform
              </span>
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              From small tasks to enterprise projects, we've got you covered with stunning visuals
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="group relative bg-white/80 backdrop-blur-sm p-8 rounded-3xl border border-slate-200/50 hover:border-transparent transition-all duration-300 hover:shadow-2xl cursor-pointer"
              >
                {/* Hover Gradient Border */}
                <div className={`absolute inset-0 ${feature.color} rounded-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                
                {/* Icon */}
                <div className={`relative w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="text-white" size={28} />
                  <div className="absolute -inset-1 bg-gradient-to-r from-white/20 to-transparent rounded-2xl blur-md"></div>
                </div>
                
                {/* Content */}
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-slate-800 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
                
                {/* Arrow */}
                <div className="mt-6 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  <div className={`w-10 h-10 ${feature.color} rounded-xl flex items-center justify-center ml-auto`}>
                    <ChevronRight className="text-white" size={20} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative py-24 px-6 bg-gradient-to-b from-white to-cream/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Loved by teams at
            </h2>
            <p className="text-xl text-slate-600">
              Join thousands of productive teams who trust Agile Flow
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="relative group">
                <div className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl border border-slate-200/50 hover:border-coral/30 transition-all duration-300 hover:shadow-xl">
                  {/* Quote Icon */}
                  <div className="text-5xl text-cream font-serif mb-4">"</div>
                  
                  <p className="text-slate-700 text-lg mb-6 italic">
                    {testimonial.content}
                  </p>
                  
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 bg-gradient-to-br ${testimonial.color} rounded-xl flex items-center justify-center text-white font-bold`}>
                      {testimonial.avatar}
                    </div>
                    <div>
                      <div className="font-bold text-slate-900">{testimonial.name}</div>
                      <div className="text-sm text-slate-500">{testimonial.role}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Final CTA */}
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cream to-sunset/20 rounded-full mb-8 border border-coral/20">
              <div className="flex">
                {['⭐', '⭐', '⭐', '⭐', '⭐'].map((star, i) => (
                  <span key={i} className="text-sunset text-lg">{star}</span>
                ))}
              </div>
              <span className="text-sm font-semibold text-slate-700">Rated 4.9/5 by 2,000+ reviews</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              Ready to transform your
              <span className="block bg-gradient-to-r from-coral to-rose bg-clip-text text-transparent">
                workflow?
              </span>
            </h2>
            
            <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
              Start your free 14-day trial. No credit card required.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/register"
                className="group relative px-10 py-5 bg-gradient-to-r from-coral to-rose text-white font-bold rounded-2xl hover:shadow-2xl hover:shadow-coral/40 transition-all duration-300 text-lg"
              >
                <span className="flex items-center gap-3">
                  Start Free Trial
                  <ArrowRight className="group-hover:translate-x-2 transition-transform" size={24} />
                </span>
                <div className="absolute -inset-1 bg-gradient-to-r from-coral to-rose rounded-2xl blur opacity-30 group-hover:opacity-50 transition-opacity"></div>
              </Link>
              
              <Link
                to="/contact"
                className="px-10 py-5 bg-white/80 backdrop-blur-sm text-slate-700 font-semibold rounded-2xl border-2 border-slate-200 hover:border-coral/30 hover:bg-cream/30 transition-all duration-300 text-lg shadow-lg"
              >
                Schedule a Demo
              </Link>
            </div>
            
            <p className="text-slate-500 text-sm mt-6">
              Free 14-day trial • No credit card required • Cancel anytime
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative px-6 py-12 border-t border-coral/10 bg-white/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-coral to-rose rounded-xl flex items-center justify-center shadow-lg shadow-coral/30">
                <Sparkles className="text-white" size={22} />
              </div>
              <div>
                <span className="text-xl font-bold bg-gradient-to-r from-coral to-rose bg-clip-text text-transparent">Agile Flow</span>
                <div className="text-xs text-slate-500">Project Management Redefined</div>
              </div>
            </div>
            
            <div className="flex items-center gap-6">
              <Link to="/privacy" className="text-sm text-slate-600 hover:text-coral transition-colors">
                Privacy
              </Link>
              <Link to="/terms" className="text-sm text-slate-600 hover:text-coral transition-colors">
                Terms
              </Link>
              <Link to="/contact" className="text-sm text-slate-600 hover:text-coral transition-colors">
                Contact
              </Link>
            </div>
            
            <div className="text-sm text-slate-600">
              © 2024 AgileFlow.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};