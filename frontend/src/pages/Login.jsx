import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Mail, Lock, ArrowRight, Sparkles, Eye, EyeOff, Shield } from 'lucide-react';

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
        {/* Left Side - Brand & Simple Message */}
        <div className="hidden md:block space-y-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="relative">
              <div className="w-14 h-14 bg-gradient-to-br from-coral to-rose rounded-2xl flex items-center justify-center shadow-lg shadow-coral/30">
                <Sparkles className="text-white" size={28} />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-3xl font-bold bg-gradient-to-r from-coral to-rose bg-clip-text text-transparent">Agile Flow</span>
              <span className="text-sm text-slate-600">boards • columns • cards</span>
            </div>
          </div>

          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Sign in to your
              <span className="block bg-gradient-to-r from-coral via-rose to-burgundy bg-clip-text text-transparent">
                workspace
              </span>
            </h1>
            <p className="text-base text-slate-600">
              Access your boards and continue where you left off.
            </p>
          </div>

          {/* Simple Features List */}
          <div className="space-y-4">
            {[
              { icon: Shield, text: 'Secure access to your projects' },
              { text: 'Manage tasks across boards' },
              { text: 'Track progress with your team' }
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-2 h-2 bg-gradient-to-r from-coral to-rose rounded-full"></div>
                <span className="text-sm text-slate-600">{item.text}</span>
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
            <div className="text-center mb-8">
              <div className="md:hidden mb-4">
                <div className="inline-flex items-center gap-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-coral to-rose rounded-xl flex items-center justify-center shadow-lg shadow-coral/30">
                    <Sparkles className="text-white" size={20} />
                  </div>
                  <span className="text-xl font-bold bg-gradient-to-r from-coral to-rose bg-clip-text text-transparent">TaskFlow</span>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-slate-900 mb-1">
                Sign in
              </h2>
              <p className="text-sm text-slate-500">
                Enter your credentials to continue
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-4 p-3 bg-rose/5 border border-rose/20 rounded-xl">
                <p className="text-sm text-rose text-center">{error}</p>
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email Field */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Email
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2">
                    <Mail className="text-slate-400" size={18} />
                  </div>
                  <input
                    type="email"
                    className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-coral focus:ring-2 focus:ring-coral/20 transition-all"
                    placeholder="name@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-sm font-medium text-slate-700">
                    Password
                  </label>
                  <Link
                    to="/forgot-password"
                    className="text-xs text-slate-500 hover:text-coral transition-colors"
                  >
                    Forgot?
                  </Link>
                </div>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2">
                    <Lock className="text-slate-400" size={18} />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="w-full pl-10 pr-10 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-coral focus:ring-2 focus:ring-coral/20 transition-all"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-coral transition-colors"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="relative w-full py-3 bg-gradient-to-r from-coral to-rose text-white font-medium rounded-xl hover:shadow-lg hover:shadow-coral/30 transition-all duration-300 disabled:opacity-50 mt-2"
              >
                <div className="flex items-center justify-center gap-2">
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Signing in...</span>
                    </>
                  ) : (
                    <>
                      <span>Sign in</span>
                      <ArrowRight size={16} />
                    </>
                  )}
                </div>
              </button>

              {/* Divider */}
              <div className="relative flex items-center justify-center my-4">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200"></div>
                </div>
                <div className="relative bg-white px-3 text-xs text-slate-400">
                  or
                </div>
              </div>

            </form>

            {/* Footer Links */}
            <div className="mt-6 text-center space-y-3">
              <p className="text-sm text-slate-600">
                New here?{' '}
                <Link
                  to="/register"
                  className="font-medium bg-gradient-to-r from-coral to-rose bg-clip-text text-transparent hover:from-rose hover:to-burgundy"
                >
                  Create account
                </Link>
              </p>

              <Link
                to="/"
                className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-coral transition-colors"
              >
                <ArrowRight className="rotate-180" size={12} />
                Back to home
              </Link>
            </div>
          </div>

          {/* Simple Security Note */}
          <div className="mt-4 text-center">
            <div className="inline-flex items-center gap-1 text-xs text-slate-400">
              <Shield size={12} />
              Secure login
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};