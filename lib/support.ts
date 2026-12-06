// Konfigurasi halaman Support, popup iklan, dan donasi. Dipakai server dan client.

/** Halaman donasi SociaBuzz. */
export const SUPPORT_URL = 'https://sociabuzz.com/donghuawatch/tribe';

/** Link iklan yang dibuka dari popup. */
export const AD_CLICK_URL = 'https://araplhn.org/4/21dd3f9576ba0a05b7b4e29258b73b11';

/** Popup iklan muncul setiap 20 menit. */
export const AD_POPUP_INTERVAL_MS = 20 * 60 * 1000;

/** Donasi yang ditampilkan di /support (urut dari nominal tertinggi). */
export const DONATION_LIST_LIMIT = 100;

export interface DonationPublic {
  id: string;
  name: string;
  amount: number; // Rupiah
  message: string;
  ts: number;
}

export const formatRupiah = (n: number) => 'Rp ' + new Intl.NumberFormat('id-ID').format(Math.round(n));
