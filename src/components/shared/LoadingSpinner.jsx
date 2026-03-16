import { Loader2 } from 'lucide-react';

export default function LoadingSpinner({ message = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-3">
      <Loader2 size={32} className="text-brand-400 animate-spin" />
      <p className="text-sm text-slate-400">{message}</p>
    </div>
  );
}
