import { Link } from 'react-router-dom';
import { Mail, ChevronLeft } from '@/utils/icons.jsx';

export default function ForgotPasswordPage() {
  return (
    <div className="h-screen md:overflow-hidden overflow-y-auto bg-gradient-to-br from-primary-light via-white to-blue-50 dark:from-neutral-900 dark:via-neutral-900 dark:to-neutral-800 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center shadow-lg mb-3">
            <span className="text-white text-xl font-display font-bold">A</span>
          </div>
        </div>
        <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-xl border border-neutral-200 dark:border-neutral-700 p-8 text-center">
          <div className="w-14 h-14 rounded-full bg-primary-light flex items-center justify-center mx-auto mb-4">
            <Mail size={24} className="text-primary" />
          </div>
          <h1 className="font-display font-bold text-xl text-neutral-900 dark:text-neutral-50 mb-2">Forgot your password?</h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-6">
            Password reset is managed by your administrator. Please contact your admin to reset your account password.
          </p>
          <div className="p-3 rounded-lg bg-primary-light dark:bg-primary/20 text-sm text-primary border border-primary/20 mb-6">
            Contact: <strong>admin@appsight.io</strong>
          </div>
          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary-dark font-medium transition-colors"
          >
            <ChevronLeft size={14} />
            Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
