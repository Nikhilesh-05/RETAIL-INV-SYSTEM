import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const navigate = useNavigate();
  const { login, register } = useAppContext();

  const handleToggle = () => setIsLogin(!isLogin);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      if (login(formData.email, formData.password)) {
        navigate('/categories');
      }
    } else {
      if (formData.password !== formData.confirmPassword) {
        // use toast? We can just alert or toast, it's mocked anyway
        import('react-hot-toast').then(({ default: toast }) => toast.error('Passwords do not match'));
        return;
      }
      if (register(formData.name, formData.email, formData.password)) {
        navigate('/categories');
      }
    }
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  return (
    <div className="absolute inset-0 flex flex-col md:flex-row bg-gradient-to-br from-srios-darkred via-srios-red to-srios-lightred font-sans">
      {/* LEFT SIDE */}
      <div className="hidden md:flex md:w-1/2 flex-col justify-center items-center relative overflow-hidden text-center px-8">
        {/* Vertical Text Accent */}
        <div className="absolute left-4 top-1/2 transform -translate-y-1/2 rotate-180 text-white/5 font-serif text-9xl tracking-[0.2em]" style={{ writingMode: 'vertical-rl' }}>
          S R I O S
        </div>
        
        <h1 className="text-8xl font-serif font-bold text-white mb-6 drop-shadow-xl z-10 w-full text-center tracking-wider">SRIOS</h1>
        <p className="text-2xl text-white/90 font-light tracking-wide z-10 drop-shadow-md">
          "Smarter Shelves, Smarter Sales"
        </p>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-full md:w-1/2 flex justify-center items-center p-6 sm:p-12 h-screen">
        <div className="glass-card w-full max-w-md p-8 pt-10 pb-10">
          <div className="md:hidden text-center mb-8">
            <h1 className="text-5xl font-serif font-bold text-white tracking-widest">SRIOS</h1>
            <p className="text-white/80 mt-2">Smarter Shelves, Smarter Sales</p>
          </div>
          
          <h2 className="text-3xl font-bold mb-2 text-white">
            {isLogin ? 'Hello! Welcome back :)' : 'Create an Account'}
          </h2>
          <p className="text-white/70 mb-8">
            {isLogin ? 'Please login to continue' : 'Join us for smarter retail optimization'}
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div>
                <input 
                  type="text" 
                  name="name" 
                  placeholder="Full Name" 
                  className="input-field"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
            )}
            <div>
              <input 
                type="email" 
                name="email" 
                placeholder="User ID / Email" 
                className="input-field"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="relative">
              <input 
                type={showPassword ? 'text' : 'password'} 
                name="password" 
                placeholder="Password" 
                className="input-field pr-12"
                value={formData.password}
                onChange={handleChange}
                required
              />
              <button 
                type="button"
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/60 hover:text-white"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            
            {!isLogin && (
              <div>
                <input 
                  type="password" 
                  name="confirmPassword" 
                  placeholder="Confirm Password" 
                  className="input-field"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </div>
            )}

            <button type="submit" className="btn-primary w-full mt-6 text-lg py-3 tracking-wide">
              {isLogin ? 'LOGIN' : 'REGISTER'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button 
              onClick={handleToggle}
              className="text-white/70 hover:text-white underline transition-colors"
            >
              {isLogin ? "Don't have an account? Register" : "Already have an account? Login"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
