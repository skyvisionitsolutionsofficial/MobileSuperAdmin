import { Link } from 'react-router-dom';
import { Home } from '@/utils/icons.jsx';

export default function NotFoundPage() {
  return (
    <div className="h-screen md:overflow-hidden overflow-y-auto bg-neutral-50 dark:bg-neutral-900 flex items-center justify-center p-4">
      <div className="text-center">
        <div className="relative mb-8">
          <div className="text-[120px] font-display font-bold text-neutral-100 dark:text-neutral-800 leading-none select-none">404</div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 rounded-2xl bg-primary-light flex items-center justify-center">
              <span className="text-primary text-2xl font-display font-bold">A</span>
            </div>
          </div>
        </div>
        <h1 className="font-display font-bold text-2xl text-neutral-900 dark:text-neutral-50 mb-2">Page Not Found</h1>
        <p className="text-neutral-400 text-sm mb-8 max-w-xs mx-auto">
          The page you're looking for doesn't exist or you don't have access to it.
        </p>
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-dark transition-colors shadow-sm"
        >
          <Home size={16} />
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}
