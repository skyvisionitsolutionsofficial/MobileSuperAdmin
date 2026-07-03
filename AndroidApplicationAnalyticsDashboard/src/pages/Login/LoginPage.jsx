import { useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext.jsx';
import { Eye, EyeOff, Smartphone, Lock } from '@/utils/icons.jsx';

export default function LoginPage() {
  const { login, isLoading, error } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectTo = searchParams.get('redirect') || '/dashboard';

  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});

  function validate() {
    const errs = {};
    if (!phoneNumber) errs.phoneNumber = 'Phone number is required';
    else if (!/^[0-9]{10}$/.test(phoneNumber)) errs.phoneNumber = 'Enter a valid 10-digit phone number';
    if (!password) errs.password = 'Password is required';
    return errs;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setFieldErrors(errs); return; }
    setFieldErrors({});
    const result = await login(phoneNumber, password, rememberMe);
    if (result.success) navigate(redirectTo, { replace: true });
  }

  return (
    <div className="h-screen md:overflow-hidden overflow-y-auto bg-gradient-to-br from-primary-light via-white to-blue-50 dark:from-neutral-900 dark:via-neutral-900 dark:to-neutral-800 flex items-center justify-center p-4">
      {/* Background pattern */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center shadow-lg mb-3">
            <span className="text-white text-xl font-display font-bold">A</span>
          </div>
          <h1 className="font-display font-bold text-2xl text-neutral-900 dark:text-neutral-50">AppSight</h1>
          <p className="text-neutral-400 text-sm mt-1">Android Analytics Dashboard</p>
        </div>

        {/* Card */}
        <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-xl border border-neutral-200 dark:border-neutral-700 p-8">
          <h2 className="font-display font-bold text-xl text-neutral-900 dark:text-neutral-50 mb-1">Welcome back</h2>
          <p className="text-sm text-neutral-400 dark:text-neutral-500 mb-6">Sign in to your dashboard</p>

          {/* API error */}
          {error && (
            <div role="alert" className="mb-4 p-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-sm text-danger">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {/* Phone Number */}
            <div>
              <label htmlFor="login-phone" className="block text-sm font-medium text-neutral-700 dark:text-neutral-200 mb-1.5">
                Phone number
              </label>
              <div className="relative">
                <Smartphone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none" />
                <input
                  id="login-phone"
                  type="tel"
                  autoComplete="tel"
                  value={phoneNumber}
                  onChange={e => { setPhoneNumber(e.target.value); setFieldErrors(f => ({ ...f, phoneNumber: '' })); }}
                  placeholder="admin"
                  disabled={isLoading}
                  aria-describedby={fieldErrors.phoneNumber ? 'phone-error' : undefined}
                  aria-invalid={!!fieldErrors.phoneNumber}
                  className={`w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border bg-white dark:bg-neutral-700 text-neutral-900 dark:text-neutral-50 placeholder:text-neutral-400 focus:outline-none focus:ring-2 transition-all ${fieldErrors.phoneNumber ? 'border-danger focus:ring-danger/30' : 'border-neutral-200 dark:border-neutral-600 focus:ring-primary/30 focus:border-primary'} disabled:opacity-50`}
                />
              </div>
              {fieldErrors.phoneNumber && <p id="phone-error" role="alert" className="mt-1.5 text-xs text-danger">{fieldErrors.phoneNumber}</p>}
            </div>

            {/* Password */}
            <div>
              <label htmlFor="login-password" className="block text-sm font-medium text-neutral-700 dark:text-neutral-200 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none" />
                <input
                  id="login-password"
                  type={showPass ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={e => { setPassword(e.target.value); setFieldErrors(f => ({ ...f, password: '' })); }}
                  placeholder="••••••••"
                  disabled={isLoading}
                  aria-describedby={fieldErrors.password ? 'password-error' : undefined}
                  aria-invalid={!!fieldErrors.password}
                  className={`w-full pl-10 pr-10 py-2.5 text-sm rounded-lg border bg-white dark:bg-neutral-700 text-neutral-900 dark:text-neutral-50 placeholder:text-neutral-400 focus:outline-none focus:ring-2 transition-all ${fieldErrors.password ? 'border-danger focus:ring-danger/30' : 'border-neutral-200 dark:border-neutral-600 focus:ring-primary/30 focus:border-primary'} disabled:opacity-50`}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(s => !s)}
                  aria-label={showPass ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 transition-colors"
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {fieldErrors.password && <p id="password-error" role="alert" className="mt-1.5 text-xs text-danger">{fieldErrors.password}</p>}
            </div>

            {/* Remember me */}
            <div className="flex items-center gap-2">
              <input
                id="remember-me"
                type="checkbox"
                checked={rememberMe}
                onChange={e => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded border-neutral-300 text-primary focus:ring-primary/30 accent-primary"
              />
              <label htmlFor="remember-me" className="text-sm text-neutral-600 dark:text-neutral-400">
                Remember me
              </label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              aria-busy={isLoading}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-primary hover:bg-primary-dark active:scale-95 text-white text-sm font-semibold rounded-lg transition-all shadow-sm disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                  </svg>
                  Signing in...
                </>
              ) : 'Sign In'}
            </button>
          </form>

          <div className="text-center mt-5">
            <Link
              to="/forgot-password"
              className="text-sm text-primary hover:text-primary-dark transition-colors"
            >
              Forgot your password?
            </Link>
          </div>
        </div>

        <p className="text-center text-xs text-neutral-400 mt-6">
          © 2026 AppSight. Admin access only.
        </p>
      </div>
    </div>
  );
}
