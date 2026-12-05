import { LangLink } from '@/components/ui/LangLink';
import Image from 'next/image';
import type { Rider } from '@/lib/types';

export default function RiderCard({ rider, priority = false }: { rider: Rider; priority?: boolean }) {
  return (
    <LangLink href={`/jezdcy/${rider.slug}`} className="group block animate-rise motion-safe:animate-pop" style={{ animationDuration: '0.6s' }}>
      <article className="card-app card-lift flex h-full flex-col !rounded-3xl transition-all duration-500 ease-editorial hover:-translate-y-1.5 hover:shadow-[0_25px_70px_-25px_rgba(16,26,36,0.45)]">
        <div className="relative aspect-[3/4] overflow-hidden rounded-t-3xl">
          <Image src={rider.image.url} alt={rider.image.alt || rider.name} fill priority={priority}
            sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-[900ms] ease-editorial group-hover:scale-[1.07]" />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-navy/60 to-transparent" aria-hidden="true" />
          <span className="absolute left-3 top-3 rounded-full bg-ivory/90 px-3 py-1 text-[0.64rem] font-bold uppercase tracking-wide2 text-navy backdrop-blur">
            {rider.role}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-4 sm:p-5">
          <div className="flex items-center gap-3">
            <Image src={rider.image.url} alt="" width={44} height={44} className="avatar-ring h-11 w-11 rounded-full object-cover" />
            <div className="min-w-0">
              <h3 className="truncate font-display text-[1.7rem] font-bold leading-tight text-navy group-hover:text-forest">{rider.name}</h3>
              {rider.specialty && <p className="truncate text-[0.78rem] font-bold text-brass-deep">{rider.specialty}</p>}
            </div>
          </div>
          {rider.description && <p className="mt-3 line-clamp-2 text-[0.86rem] font-semibold leading-snug text-charcoal/75">{rider.description}</p>}
          <div className="mt-auto flex items-center justify-between pt-4">
            <span className="text-[0.72rem] font-bold uppercase tracking-wide2 text-navy/60">{rider.experience ?? 'Zespół stajni'}</span>
            <span className="link-underline text-[0.72rem] font-bold uppercase tracking-wide2 text-navy">Profil →</span>
          </div>
        </div>
      </article>
    </LangLink>
  );
}
