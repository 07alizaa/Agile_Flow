import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Mail, Lock, User, ArrowRight, Sparkles, Eye, EyeOff, Shield, CheckCircle } from 'lucide-react';

export const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    full_name: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await register(formData.username, formData.email, formData.password, formData.full_name);
      navigate('/boards');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const checkPasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    setPasswordStrength(strength);
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setFormData({ ...formData, password: value });
    checkPasswordStrength(value);
  };

  const passwordRequirements = [
    { text: 'At least 8 characters', met: formData.password.length >= 8 },
    { text: 'One uppercase letter', met: /[A-Z]/.test(formData.password) },
    { text: 'One number', met: /[0-9]/.test(formData.password) },
    { text: 'One special character', met: /[^A-Za-z0-9]/.test(formData.password) }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream/40 via-white to-sunset/20 flex items-center justify-center p-4 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-coral/20 to-rose/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 -left-40 w-96 h-96 bg-gradient-to-r from-sunset/20 to-coral/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 right-1/4 w-60 h-60 bg-gradient-to-r from-rose/10 to-burgundy/10 rounded-full blur-3xl"></div>
        
        {/* Floating Shapes */}
        <div className="absolute top-32 right-1/4 w-6 h-6 bg-gradient-to-br from-coral to-rose rounded-full animate-float"></div>
        <div className="absolute top-48 left-1/3 w-4 h-4 bg-gradient-to-br from-sunset to-coral rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-52 right-1/3 w-5 h-5 bg-gradient-to-br from-rose to-burgundy rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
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
              <span className="text-3xl font-bold bg-gradient-to-r from-coral to-rose bg-clip-text text-transparent">TaskFlow</span>
              <span className="text-sm text-slate-600">boards • columns • cards</span>
            </div>
          </div>

          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Create your
              <span className="block bg-gradient-to-r from-coral via-rose to-burgundy bg-clip-text text-transparent">
                account
              </span>
            </h1>
            <p className="text-base text-slate-600">
              Start organizing your projects with boards, columns, and cards.
            </p>
          </div>

          {/* Simple Benefits List */}
          <div className="space-y-4">
            {[
              { icon: Shield, text: 'Secure access to your projects' },
              { text: 'Create up to 20 boards' },
              { text: '6 columns per board, 50 tasks per column' }
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-2 h-2 bg-gradient-to-r from-coral to-rose rounded-full"></div>
                <span className="text-sm text-slate-600">{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side - Registration Form */}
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
                Create account
              </h2>
              <p className="text-sm text-slate-500">
                Enter your details to get started
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-4 p-3 bg-rose/5 border border-rose/20 rounded-xl">
                <p className="text-sm text-rose text-center">{error}</p>
              </div>
            )}

            {/* Registration Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full Name Field */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2">
                    <User className="text-slate-400" size={18} />
                  </div>
                  <input
                    type="text"
                    className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-coral focus:ring-2 focus:ring-coral/20 transition-all"
                    placeholder="John Doe"
                    value={formData.full_name}
                    onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                    required
                  />
                </div>
              </div>

              {/* Username Field */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Username
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2">
                    <User className="text-slate-400" size={18} />
                  </div>
                  <input
                    type="text"
                    className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-coral focus:ring-2 focus:ring-coral/20 transition-all"
                    placeholder="johndoe"
                    value={formData.username}
                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                    required
                  />
                </div>
              </div>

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
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2">
                    <Lock className="text-slate-400" size={18} />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="w-full pl-10 pr-10 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-coral focus:ring-2 focus:ring-coral/20 transition-all"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handlePasswordChange}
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

                {/* Password Strength Indicator */}
                {formData.password && (
                  <div className="mt-2">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs text-slate-500">Strength</span>
                      <span className={`text-xs ${
                        passwordStrength <= 1 ? 'text-rose' :
                        passwordStrength <= 2 ? 'text-sunset' :
                        passwordStrength <= 3 ? 'text-coral' : 'text-emerald-500'
                      }`}>
                        {passwordStrength <= 1 ? 'Weak' :
                         passwordStrength <= 2 ? 'Fair' :
                         passwordStrength <= 3 ? 'Good' : 'Strong'}
                      </span>
                    </div>
                    <div className="h-1 bg-slate-200 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-300 ${
                          passwordStrength <= 1 ? 'bg-rose w-1/4' :
                          passwordStrength <= 2 ? 'bg-sunset w-1/2' :
                          passwordStrength <= 3 ? 'bg-coral w-3/4' : 'bg-emerald-500 w-full'
                        }`}
                      ></div>
                    </div>
                  </div>
                )}
              </div>

              {/* Password Requirements - Collapsed */}
              {formData.password && (
                <div className="space-y-1.5 bg-slate-50 p-3 rounded-xl">
                  {passwordRequirements.map((req, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <CheckCircle size={12} className={req.met ? 'text-emerald-500' : 'text-slate-300'} />
                      <span className={`text-xs ${req.met ? 'text-slate-600' : 'text-slate-400'}`}>
                        {req.text}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Terms Checkbox */}
              <div className="flex items-start mt-2">
                <input
                  type="checkbox"
                  id="terms"
                  className="w-4 h-4 text-coral bg-white border border-slate-300 rounded focus:ring-coral/20 mt-0.5"
                  required
                />
                <label htmlFor="terms" className="ml-2 text-xs text-slate-500">
                  I agree to the{' '}
                  <Link to="/terms" className="text-coral hover:text-rose">
                    Terms
                  </Link>{' '}
                  and{' '}
                  <Link to="/privacy" className="text-coral hover:text-rose">
                    Privacy Policy
                  </Link>
                </label>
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
                      <span>Creating account...</span>
                    </>
                  ) : (
                    <>
                      <span>Sign up</span>
                      <ArrowRight size={16} />
                    </>
                  )}
                </div>
              </button>

              {/* Divider - Optional but kept simple */}
              <div className="relative flex items-center justify-center my-3">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200"></div>
                </div>
                <div className="relative bg-white px-3 text-xs text-slate-400">
                  or
                </div>
              </div>

            </form>

            {/* Footer Links */}
            <div className="mt-5 text-center space-y-3">
              <p className="text-sm text-slate-600">
                Already have an account?{' '}
                <Link 
                  to="/login" 
                  className="font-medium bg-gradient-to-r from-coral to-rose bg-clip-text text-transparent hover:from-rose hover:to-burgundy"
                >
                  Sign in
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
          <div className="mt-3 text-center">
            <div className="inline-flex items-center gap-1 text-xs text-slate-400">
              <Shield size={12} />
              Secure sign up
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};