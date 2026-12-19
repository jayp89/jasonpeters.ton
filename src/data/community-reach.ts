// Community reach — counted, sourced, adjustable in one place.
// Every figure below was verified on the date in `countedOn`; the section
// total is computed from these lines, so it always reconciles exactly.
// NOTE (2026-12-19): JayP quoted "ET Netsa Apps is 30k" and clarified to
// count all four Telegram channels combined. Verified combined Telegram is
// 28,134 (@et_apps 23,678 is the big one) — close to, but not, 30k. We show
// the verified figures; if 30k is a separate app-user count, add a line.
export interface ReachLine {
  platform: string;
  handle: string;
  icon: string; // Font Awesome brand class
  url: string;
  count: number;
  detail?: string;
  sublines?: { label: string; count: number; url: string }[];
  wide?: boolean;
  source: string;
}

export const REACH_COUNTED_ON = '19 December 2026';

export const REACH_LINES: ReachLine[] = [
  {
    platform: 'TikTok',
    handle: '@ethio_jason',
    icon: 'fab fa-tiktok',
    url: 'https://www.tiktok.com/@ethio_jason',
    count: 362900,
    source: 'Public TikTok profile, 2026-12-19',
  },
  {
    platform: 'YouTube',
    handle: '@ethiotechj',
    icon: 'fab fa-youtube',
    url: 'https://www.youtube.com/@ethiotechj',
    count: 84700,
    source: 'vidIQ public count, 2026-12-18 (YouTube rounds public counts)',
  },
  {
    platform: 'ethio-tech.com',
    handle: 'readers',
    icon: 'fas fa-newspaper',
    url: 'https://ethio-tech.com',
    count: 28903,
    detail: 'Google Analytics new users, Dec 2023–Dec 2026',
    source: 'JayP GA export Acquisition_overview (ethio-tech.com, 2023-12-18 to 2026-12-19): 28,903 new users, 30,469 sessions',
  },
  {
    platform: 'Telegram',
    handle: '4 channels combined',
    icon: 'fab fa-telegram',
    url: 'https://t.me/et_apps',
    count: 28134,
    wide: true,
    sublines: [
      { label: 'ET Netsa Apps @et_apps', count: 23678, url: 'https://t.me/et_apps' },
      { label: 'ETN Ecosystem @etnetsacoin', count: 2180, url: 'https://t.me/etnetsacoin' },
      { label: 'ETHIO ቴክ NEWS @ethiojay', count: 2038, url: 'https://t.me/ethiojay' },
      { label: 'Jason Peters @jasonpeters_et', count: 238, url: 'https://t.me/jasonpeters_et' },
    ],
    source: 'Public t.me channel pages 2026-12-19; @et_apps via Telekit index crawled ~2026-12-11 (23.8K Telegram Rankings synced 2026-12-18)',
  },
  {
    platform: 'Instagram',
    handle: '@jason_peters1',
    icon: 'fab fa-instagram',
    url: 'https://www.instagram.com/jason_peters1',
    count: 10806,
    source: 'Instagram account profile via connector, 2026-12-19',
  },
  {
    platform: 'Facebook',
    handle: '@ethiojay',
    icon: 'fab fa-facebook',
    url: 'https://www.facebook.com/ethiojay',
    count: 5597,
    source: 'Facebook Page insights follower_count, 2026-12-19',
  },
  {
    platform: 'X',
    handle: '@jason_peters1',
    icon: 'fab fa-x-twitter',
    url: 'https://x.com/jason_peters1',
    count: 2355,
    source: 'Baseline recorded 2026-12-19',
  },
];

export const REACH_TOTAL = REACH_LINES.reduce((sum, line) => sum + line.count, 0);
