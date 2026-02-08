import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Mail, Lock, ArrowRight, Sparkles, Eye, EyeOff, Shield, Target } from 'lucide-react';

export const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(formData.email, formData.password);
      navigate('/boards');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream/40 via-white to-sunset/20 flex items-center justify-center p-4 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-gradient-to-r from-coral/20 to-rose/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 -right-40 w-96 h-96 bg-gradient-to-r from-sunset/20 to-coral/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 left-1/4 w-60 h-60 bg-gradient-to-r from-rose/10 to-burgundy/10 rounded-full blur-3xl"></div>
        
        {/* Floating Shapes */}
        <div className="absolute top-20 left-1/4 w-6 h-6 bg-gradient-to-br from-coral to-rose rounded-full animate-float"></div>
        <div className="absolute top-40 right-1/3 w-4 h-4 bg-gradient-to-br from-sunset to-coral rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-32 left-1/3 w-5 h-5 bg-gradient-to-br from-rose to-burgundy rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative w-full max-w-6xl grid md:grid-cols-2 gap-12 items-center">
        {/* Left Side - Brand & Features */}
        <div className="hidden md:block space-y-8">
          <div className="flex items-center gap-3 mb-12">
            <div className="relative">
              <div className="w-14 h-14 bg-gradient-to-br from-coral to-rose rounded-2xl flex items-center justify-center shadow-lg shadow-coral/30">
                <Sparkles className="text-white" size={28} />
              </div>
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-br from-sunset to-coral rounded-full border-2 border-white flex items-center justify-center">
                <Target className="text-white" size={10} />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-3xl font-bold bg-gradient-to-r from-coral to-rose bg-clip-text text-transparent">TaskFlow</span>
              <span className="text-sm text-slate-600 font-medium">Project Management</span>
            </div>
          </div>

          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              Manage projects
              <span className="block bg-gradient-to-r from-coral via-rose to-burgundy bg-clip-text text-transparent animate-gradient">
                with elegance
              </span>
            </h1>
            <p className="text-lg text-slate-600 mb-8 max-w-lg">
              Sign in to access your workspace, collaborate with your team, and bring your projects to life.
            </p>
          </div>

          {/* Features List */}
          <div className="space-y-6">
            {[
              { icon: Shield, text: 'Secure enterprise-grade platform' },
              { icon: Sparkles, text: 'Beautiful visual task management' },
              { icon: Target, text: 'Real-time team collaboration' }
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className="w-10 h-10 bg-gradient-to-br from-coral/10 to-rose/10 rounded-xl flex items-center justify-center border border-coral/20">
                  <item.icon className="text-coral" size={20} />
                </div>
                <span className="text-slate-700">{item.text}</span>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mt-12">
            {[
              { value: '10K+', label: 'Teams' },
              { value: '98%', label: 'Satisfaction' },
              { value: '99.9%', label: 'Uptime' }
            ].map((stat, index) => (
              <div key={index} className="text-center p-3 rounded-xl bg-white/50 backdrop-blur-sm border border-slate-200/50">
                <div className="text-lg font-bold bg-gradient-to-r from-coral to-rose bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-xs text-slate-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="relative">
          {/* Glass Card */}
          <div className="relative bg-white/80 backdrop-blur-xl rounded-[40px] shadow-2xl border border-white/40 p-8 md:p-10">
            {/* Decorative Corner Accents */}
            <div className="absolute -top-3 -right-3 w-6 h-6 bg-gradient-to-br from-coral to-rose rounded-lg rotate-45"></div>
            <div className="absolute -bottom-3 -left-3 w-6 h-6 bg-gradient-to-br from-sunset to-coral rounded-lg rotate-45"></div>
            
            {/* Form Header */}
            <div className="text-center mb-10">
              <div className="md:hidden mb-6">
                <div className="inline-flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-coral to-rose rounded-2xl flex items-center justify-center shadow-lg shadow-coral/30">
                    <Sparkles className="text-white" size={24} />
                  </div>
                  <div className="flex flex-col items-start">
                    <span className="text-2xl font-bold bg-gradient-to-r from-coral to-rose bg-clip-text text-transparent">TaskFlow</span>
                    <span className="text-xs text-slate-500">Project Management</span>
                  </div>
                </div>
              </div>
              
              <h2 className="text-3xl font-bold text-slate-900 mb-3">
                Welcome Back
              </h2>
              <p className="text-slate-600">
                Sign in to your account
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-6 p-4 bg-gradient-to-r from-rose/10 to-rose/5 border border-rose/20 rounded-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-rose/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Lock className="text-rose" size={16} />
                  </div>
                  <p className="text-sm text-rose">{error}</p>
                </div>
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Field */}
              <div className="group">
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2">
                    <Mail className="text-slate-400 group-focus-within:text-coral transition-colors duration-300" size={20} />
                  </div>
                  <input
                    type="email"
                    className="w-full pl-12 pr-4 py-3.5 bg-white/50 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-coral focus:ring-4 focus:ring-coral/10 transition-all duration-300"
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="group">
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-semibold text-slate-700">
                    Password
                  </label>
                  <Link 
                    to="/forgot-password" 
                    className="text-xs text-coral hover:text-rose font-medium transition-colors"
                  >
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2">
                    <Lock className="text-slate-400 group-focus-within:text-coral transition-colors duration-300" size={20} />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="w-full pl-12 pr-12 py-3.5 bg-white/50 border-2 border-slate-200 rounded-xl focus:outline-none focus:border-coral focus:ring-4 focus:ring-coral/10 transition-all duration-300"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                  />
                  <button
                    type="button"
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-coral transition-colors"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              {/* Remember Me */}
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="remember"
                  className="w-4 h-4 text-coral bg-white border-2 border-slate-300 rounded focus:ring-coral/30"
                />
                <label htmlFor="remember" className="ml-3 text-sm text-slate-600">
                  Keep me signed in for 30 days
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="group relative w-full py-4 bg-gradient-to-r from-coral to-rose text-white font-semibold rounded-xl hover:shadow-xl hover:shadow-coral/40 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed mt-2"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-coral to-rose rounded-xl blur opacity-0 group-hover:opacity-70 transition-opacity duration-300"></div>
                <div className="relative flex items-center justify-center gap-3">
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Authenticating...</span>
                    </>
                  ) : (
                    <>
                      <span>Sign In to TaskFlow</span>
                      <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
                    </>
                  )}
                </div>
              </button>

              {/* Divider */}
              <div className="relative flex items-center justify-center my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200"></div>
                </div>
                <div className="relative bg-white px-4 text-sm text-slate-500">
                  Or continue with
                </div>
              </div>

              {/* Social Login (Optional) */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  className="py-3 bg-white border-2 border-slate-200 rounded-xl hover:border-coral/30 hover:bg-cream/30 transition-all duration-300 flex items-center justify-center gap-2 text-sm font-medium text-slate-700"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  Google
                </button>
                <button
                  type="button"
                  className="py-3 bg-white border-2 border-slate-200 rounded-xl hover:border-coral/30 hover:bg-cream/30 transition-all duration-300 flex items-center justify-center gap-2 text-sm font-medium text-slate-700"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                  GitHub
                </button>
              </div>
            </form>

            {/* Footer Links */}
            <div className="mt-10 text-center space-y-4">
              <p className="text-sm text-slate-600">
                Don't have an account?{' '}
                <Link 
                  to="/register" 
                  className="font-semibold bg-gradient-to-r from-coral to-rose bg-clip-text text-transparent hover:from-rose hover:to-burgundy transition-all"
                >
                  Sign up for free
                </Link>
              </p>
              
              <Link 
                to="/" 
                className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 transition-colors group"
              >
                <ArrowRight className="rotate-180 text-slate-400 group-hover:text-coral transition-colors" size={16} />
                Back to home
              </Link>
            </div>
          </div>

          {/* Security Note */}
          <div className="mt-6 text-center">
            <div className="inline-flex items-center gap-2 text-xs text-slate-500">
              <Shield className="text-slate-400" size={12} />
              Your data is protected with 256-bit SSL encryption
            </div>
          </div>
        </div>
      </div>

      {/* CSS for floating animation */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};