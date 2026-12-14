import { useMemo } from 'react';
import { SPIRITUAL_THOUGHTS } from '../data/spiritualThoughts';
import { pickNextProductSpiritualThought } from '../lib/spiritualThoughtPicker';
import { ResilientImage } from './ResilientImage';
import { AtelierFrameCorners } from './SacredIcons';

interface SpiritualThoughtCardProps {
  /** Keyed by product slug so each product page visit picks a fresh random saint or pope */
  productSlug: string;
}

export function SpiritualThoughtCard({ productSlug }: SpiritualThoughtCardProps) {
  const thought = useMemo(() => {
    void productSlug;
    return pickNextProductSpiritualThought(SPIRITUAL_THOUGHTS);
  }, [productSlug]);

  if (!thought) return null;

  return (
    <aside
      aria-label={`Pensiero spirituale di ${thought.author}`}
      data-testid="spiritual-thought-card"
      data-thought-id={thought.id}
      className="relative mt-6 border border-[#dedbd2] bg-[#f9f8f4] p-5"
    >
      <AtelierFrameCorners />

      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <div className="w-full max-w-[220px] shrink-0 self-center border border-[#dedbd2] bg-white p-1.5 sm:w-40 sm:max-w-none sm:self-start md:w-44">
          <ResilientImage
            src={thought.imageUrl}
            alt={thought.imageAlt}
            aspectClassName="aspect-square"
          />
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-medium tracking-[0.14em] text-[#7a5e21]">
            Pensiero spirituale
          </p>

          <blockquote className="mt-2 font-editorial text-lg italic leading-snug text-[#171717] sm:text-[1.18rem]">
            «{thought.quote}»
          </blockquote>

          <div
            aria-hidden="true"
            className="my-3 h-px w-10 bg-gradient-to-r from-[#b08d3c]/70 to-transparent"
          />

          <p className="text-sm font-medium text-[#171717]">{thought.author}</p>
          <p className="mt-0.5 text-xs text-[#5c5952]">{thought.title}</p>
          <p className="mt-1 text-[11px] text-[#78746b]">{thought.source}</p>
        </div>
      </div>
    </aside>
  );
}
