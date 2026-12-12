import { useEffect, useMemo, useRef } from 'react';

export type AdsterraBannerId =
  | 'banner_160x600'
  | 'banner_468x60'
  | 'banner_300x250'
  | 'banner_728x90'
  | 'banner_320x50';

interface BannerConfig {
  key: string;
  width: number;
  height: number;
  scriptSrc: string;
}

export const ADSTERRA_BANNERS: Record<AdsterraBannerId, BannerConfig> = {
  banner_160x600: {
    key: 'd0f602b145f459421c8b402081a07588',
    width: 160,
    height: 600,
    scriptSrc: 'https://bicea.org/22/d0f602b145f459421c8b402081a07588',
  },
  banner_468x60: {
    key: 'c6ba388f0ad2bdba5bec9be9db52c71e',
    width: 468,
    height: 60,
    scriptSrc: 'https://bicea.org/22/c6ba388f0ad2bdba5bec9be9db52c71e',
  },
  banner_300x250: {
    key: 'de3d844b54b88dde37d8107e7bea10c0',
    width: 300,
    height: 250,
    scriptSrc: 'https://bicea.org/22/de3d844b54b88dde37d8107e7bea10c0',
  },
  banner_728x90: {
    key: '0a5d312cfdd34399370b47fff0711c32',
    width: 728,
    height: 90,
    scriptSrc: 'https://bicea.org/22/0a5d312cfdd34399370b47fff0711c32',
  },
  banner_320x50: {
    key: 'cd59f69fe7906fcfaae3832d98e235a8',
    width: 320,
    height: 50,
    scriptSrc: 'https://bicea.org/22/cd59f69fe7906fcfaae3832d98e235a8',
  },
};

export function AdsterraBannerFrame({ bannerId }: { bannerId: AdsterraBannerId }) {
  const cfg = ADSTERRA_BANNERS[bannerId];

  const srcDoc = useMemo(
    () => `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <style>
      html, body { margin: 0; padding: 0; overflow: hidden; background: transparent; display: flex; justify-content: center; align-items: center; width: 100%; height: 100%; }
    </style>
  </head>
  <body>
    <script>
      atOptions = {
        'key' : '${cfg.key}',
        'format' : 'iframe',
        'height' : ${cfg.height},
        'width' : ${cfg.width},
        'params' : {}
      };
    </script>
    <script data-cfasync="false" src="${cfg.scriptSrc}"></script>
  </body>
</html>`,
    [cfg.height, cfg.key, cfg.scriptSrc, cfg.width],
  );

  return (
    <iframe
      title={`Sponsored ad ${cfg.width}x${cfg.height}`}
      srcDoc={srcDoc}
      width={cfg.width}
      height={cfg.height}
      scrolling="no"
      frameBorder={0}
      style={{ width: `${cfg.width}px`, height: `${cfg.height}px`, maxWidth: '100%' }}
      className="border-0 overflow-hidden mx-auto block"
    />
  );
}

const NATIVE_SCRIPT_SRC = 'https://bicea.org/21/1cdcc1254cfb44c17096afa1df4a3ea5';
const NATIVE_CONTAINER_ID = 'container-1cdcc1254cfb44c17096afa1df4a3ea5';

export function AdsterraNativeBanner() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const existing = host.querySelector(`script[src="${NATIVE_SCRIPT_SRC}"]`);
    if (existing) existing.remove();

    const script = document.createElement('script');
    script.async = true;
    script.setAttribute('fetchpriority', 'high');
    script.setAttribute('data-cfasync', 'false');
    script.src = NATIVE_SCRIPT_SRC;
    host.appendChild(script);

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  return (
    <div ref={hostRef} className="w-full min-h-[100px] flex items-center justify-center">
      <div id={NATIVE_CONTAINER_ID} className="w-full" />
    </div>
  );
}
