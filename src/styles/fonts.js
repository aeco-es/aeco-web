import localFont from 'next/font/local';

export const corbel = localFont({
  src: [
    { path: '../../public/fonts/corbel-light.ttf', weight: '300', style: 'normal' }
  ],
  variable: '--font-corbel'
});

export const georgia = localFont({
  src: [
    { path: '../../public/fonts/georgia.ttf', weight: '300', style: 'normal' }
  ],
  variable: '--font-georgia'
});
