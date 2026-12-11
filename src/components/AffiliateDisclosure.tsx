import { Link } from '../lib/router';
import { SITE_CONFIG } from '../data/siteConfig';
import { AtelierFrameCorners, PillarIcon } from './SacredIcons';

interface AffiliateDisclosureProps {
  compact?: boolean;
  showDemoNote?: boolean;
}

export function AffiliateDisclosure({
  compact = false,
  showDemoNote = true,
}: AffiliateDisclosureProps) {
  if (compact) {
    return (
      <aside
        aria-label="Informativa sui link affiliati"
        className="flex items-start gap-3.5 border border-[#dedbd2] bg-[#f1ede4] px-5 py-4 text-xs leading-relaxed text-[#292929]"
      >
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border border-[#dedbd2] bg-[#f8f6f0] text-[#7a5e21]">
          <PillarIcon variant="transparency" className="h-4 w-4" />
        </span>
        <p>
          <strong className="font-semibold text-[#171717]">Trasparenza:</strong>{' '}
          {SITE_CONFIG.disclosures.editorialTransparency}{' '}
          {SITE_CONFIG.disclosures.amazonMandatory}{' '}
          <Link
            to="/informativa-affiliazione"
            className="font-medium text-[#7a5e21] underline underline-offset-4 hover:text-[#171717]"
          >
            Leggi l’informativa completa
          </Link>
          .
        </p>
      </aside>
    );
  }

  return (
    <section
      aria-labelledby="transparency-heading"
      className="relative border border-[#dedbd2] bg-[#f1ede4] p-6 sm:p-9"
    >
      <AtelierFrameCorners />
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#dedbd2] bg-[#f8f6f0] text-[#7a5e21]">
          <PillarIcon variant="transparency" className="h-6 w-6" />
        </div>
        <div className="max-w-3xl">
          <p className="text-xs font-medium text-[#7a5e21]">Trasparenza editoriale e affiliazione</p>
          <h2
            id="transparency-heading"
            className="mt-1.5 font-editorial text-2xl font-medium text-[#171717] sm:text-3xl"
          >
            Come funziona questo sito e come gestiamo i link ad Amazon.it
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#292929]">
            {SITE_CONFIG.disclosures.editorialTransparency}
          </p>
          <p className="mt-2.5 text-sm font-medium text-[#171717]">
            {SITE_CONFIG.disclosures.amazonMandatory}
          </p>
          {showDemoNote && (
            <p className="mt-3 border-t border-[#dedbd2] pt-3 text-xs leading-relaxed text-[#5c5952]">
              {SITE_CONFIG.disclosures.demoNotice}
            </p>
          )}
          <div className="mt-4 flex flex-wrap gap-5 text-xs font-medium">
            <Link
              to="/informativa-affiliazione"
              className="text-[#7a5e21] underline underline-offset-4 hover:text-[#171717]"
            >
              Informativa sui link affiliati
            </Link>
            <Link
              to="/disclaimer"
              className="text-[#292929] underline decoration-[#dedbd2] underline-offset-4 hover:text-[#7a5e21]"
            >
              Disclaimer e avvertenze
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
