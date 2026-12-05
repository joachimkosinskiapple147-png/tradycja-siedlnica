import { cn } from '@/lib/utils';

export function Ornament({ className }: { className?: string }) {
  // Delikatny mosiężny liść — motyw z logo (laur), używany jako separator.
  return (
    <svg viewBox="0 0 120 24" className={cn('ornament h-4 w-24 text-brass', className)} fill="none" aria-hidden="true">
      <path d="M2 12h38M82 12h38" stroke="currentColor" strokeWidth="1" />
      <path
        d="M60 4c-3 3-3 5 0 8 3-3 3-5 0-8ZM60 20c-3-3-3-5 0-8 3 3 3 5 0 8Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <circle cx="60" cy="12" r="1.4" fill="currentColor" />
    </svg>
  );
}
