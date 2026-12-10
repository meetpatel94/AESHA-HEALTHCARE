import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, LogIn, ShieldAlert, ArrowLeft, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { DemoAuthError } from '../auth/authService';
import type { DemoUser } from '../types';
import { EASE_PREMIUM } from './MotionPrimitives';

function destinationFor(user: DemoUser, from?: string): string {
  if (from && from.startsWith('/admin') && user.role === 'admin') return from;
  if (from && from.startsWith('/user') && user.role === 'customer') return from;
  return user.role === 'admin' ? '/admin/dashboard' : '/user/dashboard';
}

export const LoginForm: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from;

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError(null);
    setSubmitting(true);
    try {
      const user = await login(identifier, password, remember);
      navigate(destinationFor(user, from), { replace: true });
    } catch (err) {
      setError(
        err instanceof DemoAuthError
          ? err.message
          : 'Something went wrong while signing in. Please try again.'
      );
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full px-4 py-3 rounded-lg border border-slate-300 bg-white text-[15px] text-[#172B4D] placeholder:text-slate-400 focus:border-[#087FC4] focus:ring-2 focus:ring-[#087FC4]/20 outline-none transition-all';

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: EASE_PREMIUM }}
      className="w-full max-w-[440px]"
    >
      <div className="bg-white rounded-2xl border border-slate-200 shadow-[0_28px_70px_rgba(7,24,50,0.18)] p-6 sm:p-8">
        <div className="mb-6">
          <p className="text-[11.5px] font-extrabold uppercase tracking-[0.16em] text-[#087FC4]">
            Secure Demo Access
          </p>
          <h1 className="mt-2 text-2xl font-extrabold text-[#0B2345]">
            Sign in to your account
          </h1>
          <p className="mt-1.5 text-[14px] text-[#64748B]">
            Access your customer portal or the admin console.
          </p>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            transition={{ duration: 0.28 }}
            className="mb-5 overflow-hidden"
          >
            <div className="flex items-start gap-2.5 px-4 py-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-[13.5px]">
              <ShieldAlert className="w-4.5 h-4.5 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          </motion.div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label
              htmlFor="login-identifier"
              className="block text-[13px] font-bold text-[#0B2345] mb-1.5"
            >
              Email / Username
            </label>
            <input
              id="login-identifier"
              type="text"
              autoComplete="username"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="you@example.com"
              className={inputClass}
              required
            />
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="block text-[13px] font-bold text-[#0B2345] mb-1.5"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className={`${inputClass} pr-12`}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-md flex items-center justify-center text-[#64748B] hover:text-[#087FC4] hover:bg-[#EAF5FC] transition-colors cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="w-4.5 h-4.5" />
                ) : (
                  <Eye className="w-4.5 h-4.5" />
                )}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 pt-0.5">
            <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 accent-[#087FC4] cursor-pointer"
              />
              <span className="text-[13.5px] text-[#172B4D] font-medium">
                Remember me
              </span>
            </label>
            <button
              type="button"
              onClick={() =>
                alert(
                  'Demo UI only: password reset will be handled by the backend email service in a later phase.'
                )
              }
              className="text-[13.5px] font-semibold text-[#087FC4] hover:text-[#0B2345] transition-colors cursor-pointer"
            >
              Forgot password?
            </button>
          </div>

          <motion.button
            type="submit"
            disabled={submitting}
            whileHover={submitting ? undefined : { y: -1 }}
            whileTap={submitting ? undefined : { scale: 0.985 }}
            transition={{ duration: 0.2 }}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 mt-1 bg-[#0B2345] hover:bg-[#087FC4] text-white text-[15px] font-bold rounded-lg transition-colors disabled:opacity-70 cursor-pointer"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4.5 h-4.5 animate-spin" />
                Signing in…
              </>
            ) : (
              <>
                <LogIn className="w-4.5 h-4.5" />
                Sign In
              </>
            )}
          </motion.button>
        </form>

        <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#64748B] hover:text-[#087FC4] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <span className="text-[12px] text-slate-400">
            Phase 1 demo auth
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default LoginForm;
