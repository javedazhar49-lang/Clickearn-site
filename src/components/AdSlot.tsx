import { usePlatform } from '../context/PlatformContext';

interface AdSlotProps {
  placementKey:
    | 'header_leaderboard'
    | 'hero_banner'
    | 'top_content'
    | 'sidebar_1'
    | 'sidebar_2'
    | 'in_article_1'
    | 'in_article_2'
    | 'bottom_article'
    | 'footer_banner'
    | 'mobile_top'
    | 'mobile_in_content';
  className?: string;
}

const SIZE_STYLES: Record<string, string> = {
  header_leaderboard: 'hidden lg:flex w-[728px] max-w-full h-[90px] mx-auto',
  hero_banner: 'hidden lg:flex w-[970px] max-w-full h-[250px] mx-auto',
  top_content: 'hidden md:flex w-[336px] max-w-full h-[280px] mx-auto',
  sidebar_1: 'hidden lg:flex w-[300px] h-[250px]',
  sidebar_2: 'hidden lg:flex w-[300px] h-[600px]',
  in_article_1: 'flex w-full min-h-[120px]',
  in_article_2: 'flex w-full min-h-[120px]',
  bottom_article: 'flex w-full min-h-[120px]',
  footer_banner: 'flex w-full max-w-[970px] min-h-[90px] mx-auto',
  mobile_top: 'flex lg:hidden w-full min-h-[100px]',
  mobile_in_content: 'flex lg:hidden w-full min-h-[250px]',
};

export function AdSlot({ placementKey, className = '' }: AdSlotProps) {
  const { adPlacements, settings, consent, openConsentModal } = usePlatform();

  const placement = adPlacements.find((p) => p.placementKey === placementKey);
  if (!placement || !placement.enabled) {
    return null;
  }

  const publisherId =
    settings.find((s) => s.key === 'adsense_publisher_id')?.value ||
    'ca-pub-XXXXXXXXXXXXXXXX';

  const sizeClass = SIZE_STYLES[placementKey] ?? 'flex w-full min-h-[90px]';

  return (
    <aside
      aria-label={`Advertisement: ${placement.label}`}
      data-ad-placement={placement.placementKey}
      data-ad-slot={placement.slotId}
      className={`${sizeClass} flex-col items-center justify-center bg-white dark:bg-[#121A2B] border border-slate-200/80 dark:border-slate-800 rounded-2xl px-4 py-3 text-center select-none ${className}`}
    >
      <span className="text-[11px] font-medium tracking-wide text-slate-400 uppercase mb-1">
        Advertisement
      </span>

      {consent.advertising ? (
        <div className="space-y-0.5">
          <p className="text-xs font-medium text-[#0F172A] dark:text-slate-200">
            {placement.label} ({placement.dimensions})
          </p>
          <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
            AdSense Container · {publisherId} · {placement.slotId}
          </p>
        </div>
      ) : (
        <div className="space-y-1">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Advertising slot paused pending cookie preference ({placement.dimensions}).
          </p>
          <button
            type="button"
            onClick={openConsentModal}
            className="text-xs font-medium text-[#0B1F3A] dark:text-[#10B981] underline underline-offset-2 hover:opacity-80 cursor-pointer"
          >
            Manage Privacy Preferences
          </button>
        </div>
      )}
    </aside>
  );
}
