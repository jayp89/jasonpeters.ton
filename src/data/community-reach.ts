// Community reach — counted, sourced, adjustable in one place.
// Every figure below was verified on the date in `countedOn`; the section
// total is computed from these lines, so it always reconciles exactly.
// NOTE (2026-12-19): JayP quoted "ET Netsa Apps is 30k". The ET Netsa Apps
// Telegram channel's public count we could verify is 23,678 (Telekit index,
// crawled ~2026-12-11; Telegram Rankings shows 23.8K synced 2026-12-18).
// If the 30k is a separate app-user figure, add it as its own line here and
// the total updates automatically.
export interface ReachLine {
  platform: string;
  handle: string;
  icon: string; // Font Awesome brand class
  url: string;
  count: number;
  detail?: string;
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
    platform: 'ET Netsa Apps',
    handle: '@et_apps · Telegram',
    icon: 'fab fa-telegram',
    url: 'https://t.me/et_apps',
    count: 23678,
    source: 'Telekit channel index, crawled ~2026-12-11 (23.8K on Telegram Rankings, synced 2026-12-18)',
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
    platform: 'Telegram channels',
    handle: 'NEWS + ETN Ecosystem',
    icon: 'fab fa-telegram-plane',
    url: 'https://t.me/ethiojay',
    count: 4218,
    detail: 'ETHIO ቴክ NEWS 2,038 + ETN Ecosystem 2,180',
    source: 'Public t.me channel pages, 2026-12-19',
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
