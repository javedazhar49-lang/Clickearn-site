import { usePlatform } from '../context/PlatformContext';
import { AdsterraBannerFrame, AdsterraNativeBanner } from './AdsterraUnits';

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
  header_leaderboard: 'hidden lg:flex w-full max-w-[760px] min-h-[112px] mx-auto',
  hero_banner: 'flex w-full max-w-[980px] min-h-[120px] mx-auto',
  top_content: 'flex w-full max-w-[336px] min-h-[275px] mx-auto',
  sidebar_1: 'hidden lg:flex w-[320px] min-h-[275px] mx-auto',
  sidebar_2: 'hidden lg:flex w-[190px] min-h-[625px] mx-auto',
  in_article_1: 'flex w-full min-h-[120px]',
  in_article_2: 'hidden sm:flex w-full min-h-[90px]',
  bottom_article: 'flex w-full min-h-[90px]',
  footer_banner: 'flex w-full max-w-[760px] min-h-[90px] mx-auto',
  mobile_top: 'flex lg:hidden w-full min-h-[72px]',
  mobile_in_content: 'flex lg:hidden w-full min-h-[275px]',
};

export function AdSlot({ placementKey, className = '' }: AdSlotProps) {
  const { adPlacements, consent, openConsentModal } = usePlatform();

  const placement = adPlacements.find((p) => p.placementKey === placementKey);
  if (placement && !placement.enabled) {
    return null;
  }

  // Respect explicit user opt-out via Consent modal; otherwise load Adsterra units immediately
  const optedOutOfAds = consent.decided && !consent.advertising;
  const sizeClass = SIZE_STYLES[placementKey] ?? 'flex w-full min-h-[90px]';

  const renderAdsterraUnit = () => {
    switch (placementKey) {
      case 'header_leaderboard':
        return <AdsterraBannerFrame bannerId="banner_728x90" />;
      case 'hero_banner':
      case 'in_article_1':
        return <AdsterraNativeBanner />;
      case 'top_content':
      case 'sidebar_1':
      case 'mobile_in_content':
        return <AdsterraBannerFrame bannerId="banner_300x250" />;
      case 'sidebar_2':
        return <AdsterraBannerFrame bannerId="banner_160x600" />;
      case 'in_article_2':
        return <AdsterraBannerFrame bannerId="banner_468x60" />;
      case 'mobile_top':
        return <AdsterraBannerFrame bannerId="banner_320x50" />;
      case 'bottom_article':
      case 'footer_banner':
        return (
          <>
            <div className="hidden sm:flex justify-center w-full">
              <AdsterraBannerFrame bannerId="banner_468x60" />
            </div>
            <div className="flex sm:hidden justify-center w-full">
              <AdsterraBannerFrame bannerId="banner_320x50" />
            </div>
          </>
        );
      default:
        return <AdsterraBannerFrame bannerId="banner_300x250" />;
    }
  };

  return (
    <aside
      aria-label={`Advertisement: ${placement?.label ?? placementKey}`}
      data-ad-placement={placementKey}
      className={`${sizeClass} flex-col items-center justify-center bg-white dark:bg-[#121A2B] border border-slate-200/80 dark:border-slate-800 rounded-2xl px-3 py-2.5 text-center select-none overflow-hidden ${className}`}
    >
      <span className="text-[10px] font-medium tracking-wider text-slate-400 uppercase mb-1.5">
        Advertisement
      </span>

      {optedOutOfAds ? (
        <div className="space-y-1 py-2">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Advertising paused per your privacy preferences.
          </p>
          <button
            type="button"
            onClick={openConsentModal}
            className="text-xs font-medium text-[#0B1F3A] dark:text-[#10B981] underline underline-offset-2 hover:opacity-80 cursor-pointer"
          >
            Manage Privacy Preferences
          </button>
        </div>
      ) : (
        <div className="w-full flex items-center justify-center">
          {renderAdsterraUnit()}
        </div>
      )}
    </aside>
  );
}
