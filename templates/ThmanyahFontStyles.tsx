import React from 'react';
import { staticFile } from 'remotion';

/**
 * Official Studio Default Arabic Typeface — Thmanyah Font Family (خط ثمانية)
 *
 * Families included:
 * - 'ThmanyahSans'         (300, 400, 500, 700, 900) -> Default for modern ads, B2B, UI, TikTok/Reels captions
 * - 'ThmanyahSerifDisplay' (300, 400, 500, 700, 900) -> Luxury cinema headlines (perfumes, storytelling, editorial)
 * - 'ThmanyahSerifText'    (300, 400, 500, 700, 900) -> Editorial sublines and narrative copy
 *
 * Copy `fonts/thmanyah/<family>/woff2/*.woff2` into your Remotion project's `public/fonts/thmanyah/` folder.
 */
export const ThmanyahFontStyles: React.FC = () => {
  return (
    <style>{`
      /* === THMANYAH SANS === */
      @font-face {
        font-family: 'ThmanyahSans';
        src: url('${staticFile('fonts/thmanyah/sans/woff2/thmanyahsans-Light.woff2')}') format('woff2');
        font-weight: 300;
        font-style: normal;
        font-display: block;
      }
      @font-face {
        font-family: 'ThmanyahSans';
        src: url('${staticFile('fonts/thmanyah/sans/woff2/thmanyahsans-Regular.woff2')}') format('woff2');
        font-weight: 400;
        font-style: normal;
        font-display: block;
      }
      @font-face {
        font-family: 'ThmanyahSans';
        src: url('${staticFile('fonts/thmanyah/sans/woff2/thmanyahsans-Medium.woff2')}') format('woff2');
        font-weight: 500;
        font-style: normal;
        font-display: block;
      }
      @font-face {
        font-family: 'ThmanyahSans';
        src: url('${staticFile('fonts/thmanyah/sans/woff2/thmanyahsans-Bold.woff2')}') format('woff2');
        font-weight: 700;
        font-style: normal;
        font-display: block;
      }
      @font-face {
        font-family: 'ThmanyahSans';
        src: url('${staticFile('fonts/thmanyah/sans/woff2/thmanyahsans-Black.woff2')}') format('woff2');
        font-weight: 900;
        font-style: normal;
        font-display: block;
      }

      /* === THMANYAH SERIF DISPLAY === */
      @font-face {
        font-family: 'ThmanyahSerifDisplay';
        src: url('${staticFile('fonts/thmanyah/serif-display/woff2/thmanyahserifdisplay-Light.woff2')}') format('woff2');
        font-weight: 300;
        font-style: normal;
        font-display: block;
      }
      @font-face {
        font-family: 'ThmanyahSerifDisplay';
        src: url('${staticFile('fonts/thmanyah/serif-display/woff2/thmanyahserifdisplay-Regular.woff2')}') format('woff2');
        font-weight: 400;
        font-style: normal;
        font-display: block;
      }
      @font-face {
        font-family: 'ThmanyahSerifDisplay';
        src: url('${staticFile('fonts/thmanyah/serif-display/woff2/thmanyahserifdisplay-Medium.woff2')}') format('woff2');
        font-weight: 500;
        font-style: normal;
        font-display: block;
      }
      @font-face {
        font-family: 'ThmanyahSerifDisplay';
        src: url('${staticFile('fonts/thmanyah/serif-display/woff2/thmanyahserifdisplay-Bold.woff2')}') format('woff2');
        font-weight: 700;
        font-style: normal;
        font-display: block;
      }
      @font-face {
        font-family: 'ThmanyahSerifDisplay';
        src: url('${staticFile('fonts/thmanyah/serif-display/woff2/thmanyahserifdisplay-Black.woff2')}') format('woff2');
        font-weight: 900;
        font-style: normal;
        font-display: block;
      }

      /* === THMANYAH SERIF TEXT === */
      @font-face {
        font-family: 'ThmanyahSerifText';
        src: url('${staticFile('fonts/thmanyah/serif-text/woff2/thmanyahseriftext-Regular.woff2')}') format('woff2');
        font-weight: 400;
        font-style: normal;
        font-display: block;
      }
      @font-face {
        font-family: 'ThmanyahSerifText';
        src: url('${staticFile('fonts/thmanyah/serif-text/woff2/thmanyahseriftext-Medium.woff2')}') format('woff2');
        font-weight: 500;
        font-style: normal;
        font-display: block;
      }
      @font-face {
        font-family: 'ThmanyahSerifText';
        src: url('${staticFile('fonts/thmanyah/serif-text/woff2/thmanyahseriftext-Bold.woff2')}') format('woff2');
        font-weight: 700;
        font-style: normal;
        font-display: block;
      }
      @font-face {
        font-family: 'ThmanyahSerifText';
        src: url('${staticFile('fonts/thmanyah/serif-text/woff2/thmanyahseriftext-Black.woff2')}') format('woff2');
        font-weight: 900;
        font-style: normal;
        font-display: block;
      }
    `}</style>
  );
};
