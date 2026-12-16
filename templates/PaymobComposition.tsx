import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  Loop,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { FontStyles } from './FontStyles';

const BRAND = {
  blue: '#144DFF',
  blueLight: '#4C7BFF',
  obsidian: '#0A0E1A',
  white: '#FFFFFF',
  green: '#16A34A',
  waBg: '#0B141A',
  waBar: '#1F2C34',
  waIncoming: '#202C33',
  waOutgoing: '#005C4B',
  waAccent: '#00A884',
  waReadBlue: '#53BDEB',
  cibNavy: '#004B87',
  cibNavyDark: '#00325E',
  cibOrange: '#F37021',
};

const FONT_FAMILY = "'Alexandria', sans-serif";

const EDITORIAL_SHADOW =
  '0 8px 32px rgba(0, 0, 0, 0.78), 0 2px 10px rgba(0, 0, 0, 0.55)';

/* ============================================================================
 * Authentic WhatsApp Dark Doodle Wallpaper SVG Data URI (~7.5% crisp opacity)
 * ========================================================================== */
const WA_DOODLE_SVG = `<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 180 180' fill='none' stroke='%23E9EDEF' stroke-opacity='0.075' stroke-width='1.7' stroke-linecap='round' stroke-linejoin='round'><path d='M18 24h20a6 6 0 0 1 6 6v10a6 6 0 0 1-6 6H25l-7 6v-6a6 6 0 0 1-6-6V30a6 6 0 0 1 6-6z'/><path d='M78 18v12a8 8 0 0 1-16 0V18h16zm0 3h4a3 3 0 0 1 0 6h-4'/><path d='M124 22l18 7-7 4-4 7-7-18z'/><rect x='150' y='24' width='16' height='14' rx='3'/><path d='M154 24v-4a4 4 0 0 1 8 0v4'/><circle cx='34' cy='86' r='10'/><path d='M30 85h.01M38 85h.01M30 90c2 2.5 6 2.5 8 0'/><path d='M80 76c0-4 3-7 7-7s7 3 7 7c0 6-7 11-7 11s-7-5-7-11z'/><path d='M128 74h18a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3h-18a3 3 0 0 1-3-3V77a3 3 0 0 1 3-3zm9 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8z'/><path d='M18 136l6 6 12-12M25 136l6 6 12-12'/><path d='M76 132c3 6 8 11 14 14l4-4 6 2v6c-12 0-22-10-22-22h6l2 6-4 4z'/><polygon points='136,124 139,131 146,132 141,137 142,144 136,140 130,144 131,137 126,132 133,131'/><circle cx='164' cy='94' r='3'/><circle cx='58' cy='56' r='2.5'/><circle cx='110' cy='52' r='2.5'/><circle cx='162' cy='154' r='2.5'/><path d='M52 158h14m-7-7v14'/></svg>`;

const WA_WALLPAPER_STYLE: React.CSSProperties = {
  backgroundColor: BRAND.waBg,
  backgroundImage: `url("data:image/svg+xml,${WA_DOODLE_SVG}")`,
  backgroundRepeat: 'repeat',
  backgroundSize: '200px 200px',
};

/* ============================================================================
 * Authentic WhatsApp Blue Double Checkmarks
 * ========================================================================== */
const WhatsAppTicks: React.FC<{ color?: string; size?: number }> = ({
  color = BRAND.waReadBlue,
  size = 24,
}) => (
  <svg
    width={size}
    height={Math.round(size * 0.65)}
    viewBox="0 0 24 16"
    fill="none"
    style={{ flexShrink: 0 }}
  >
    <path
      d="M1.5 8.5L5.8 12.8L14.5 3.5"
      stroke={color}
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M8.5 8.5L12.8 12.8L21.5 3.5"
      stroke={color}
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* ============================================================================
 * FULL-SCREEN 1080x1920 EDGE-TO-EDGE NATIVE WHATSAPP HEADER BAR (#1F2C34)
 * Extends cleanly from top edge with safe-zone padding — ZERO floating boxes!
 * ========================================================================== */
const FullScreenWhatsAppHeader: React.FC<{
  contactName?: string;
  statusText: string;
  isOnline?: boolean;
}> = ({ contactName = 'أحمد — عميل جديد', statusText, isOnline = true }) => (
  <div
    style={{
      width: '100%',
      backgroundColor: BRAND.waBar,
      paddingTop: 145,
      paddingBottom: 28,
      paddingLeft: 44,
      paddingRight: 44,
      borderBottom: '1px solid rgba(255, 255, 255, 0.07)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      direction: 'rtl',
    }}
  >
    {/* RTL Start: Back Chevron + Avatar + Name/Status */}
    <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
        <path
          d="M9 5L16 12L9 19"
          stroke="#AEBAC1"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div
        style={{
          width: 72,
          height: 72,
          borderRadius: '50%',
          background: 'linear-gradient(140deg, #00A884 0%, #0F766E 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: FONT_FAMILY,
          fontWeight: 900,
          fontSize: 34,
          color: BRAND.white,
          flexShrink: 0,
        }}
      >
        أ
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontWeight: 900,
            fontSize: 34,
            color: '#E9EDEF',
            lineHeight: 1.15,
          }}
        >
          {contactName}
        </div>
        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontWeight: 700,
            fontSize: 24,
            color: isOnline ? '#00A884' : '#8696A0',
            lineHeight: 1.15,
          }}
        >
          {statusText}
        </div>
      </div>
    </div>

    {/* RTL End: Video & Voice Call Icons */}
    <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
      <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
        <rect
          x="2"
          y="6"
          width="14"
          height="12"
          rx="2.6"
          stroke="#AEBAC1"
          strokeWidth="2.1"
        />
        <path
          d="M16 10.2L21.5 7.2V16.8L16 13.8V10.2Z"
          stroke="#AEBAC1"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
      </svg>
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
        <path
          d="M6.62 10.79C8.06 13.62 10.38 15.94 13.21 17.38L15.41 15.18C15.69 14.9 16.08 14.82 16.43 14.93C17.55 15.3 18.75 15.5 20 15.5C20.55 15.5 21 15.95 21 16.5V20C21 20.55 20.55 21 20 21C10.61 21 3 13.39 3 4C3 3.45 3.45 3 4 3H7.5C8.05 3 8.5 3.45 8.5 4C8.5 5.25 8.7 6.45 9.07 7.57C9.18 7.92 9.1 8.31 8.82 8.59L6.62 10.79Z"
          stroke="#AEBAC1"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  </div>
);

/* ============================================================================
 * FULL-SCREEN WHATSAPP BOTTOM COMPOSE BAR (Pinned neatly at bottom edge)
 * ========================================================================== */
const FullScreenWhatsAppInputBar: React.FC = () => (
  <div
    style={{
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 64,
      padding: '0 36px',
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      direction: 'rtl',
      opacity: 0.72,
    }}
  >
    <div
      style={{
        flex: 1,
        height: 74,
        borderRadius: 999,
        backgroundColor: BRAND.waBar,
        padding: '0 28px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9.5" stroke="#8696A0" strokeWidth="2" />
          <circle cx="9" cy="10" r="1.2" fill="#8696A0" />
          <circle cx="15" cy="10" r="1.2" fill="#8696A0" />
          <path
            d="M8.5 14.5C9.5 16 14.5 16 15.5 14.5"
            stroke="#8696A0"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
        <span
          style={{
            fontFamily: FONT_FAMILY,
            fontWeight: 400,
            fontSize: 28,
            color: '#8696A0',
          }}
        >
          رسالة
        </span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
          <path
            d="M21.44 11.05L12.25 20.24C10.14 22.35 6.72 22.35 4.61 20.24C2.5 18.13 2.5 14.71 4.61 12.6L13.8 3.41C15.21 2 17.49 2 18.9 3.41C20.31 4.82 20.31 7.1 18.9 8.51L9.7 17.7C9 18.41 7.86 18.41 7.15 17.7C6.45 17 6.45 15.86 7.15 15.15L15.64 6.67"
            stroke="#8696A0"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
          <path
            d="M4 8.5C4 7.4 4.9 6.5 6 6.5H8L9.5 4.5H14.5L16 6.5H18C19.1 6.5 20 7.4 20 8.5V17.5C20 18.6 19.1 19.5 18 19.5H6C4.9 19.5 4 18.6 4 17.5V8.5Z"
            stroke="#8696A0"
            strokeWidth="2"
          />
          <circle cx="12" cy="13" r="3.2" stroke="#8696A0" strokeWidth="2" />
        </svg>
      </div>
    </div>

    <div
      style={{
        width: 74,
        height: 74,
        borderRadius: '50%',
        backgroundColor: BRAND.waAccent,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
        <rect x="9" y="3" width="6" height="11" rx="3" fill="#0B141A" />
        <path
          d="M5.5 11.5C5.5 15.1 8.4 18 12 18C15.6 18 18.5 15.1 18.5 11.5M12 18V21.5M9 21.5H15"
          stroke="#0B141A"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  </div>
);

/* ============================================================================
 * Paymob Geometric SVG Wordmark (supports dark or light background cleanly)
 * ========================================================================== */
const PaymobWordmark: React.FC<{
  size?: number;
  darkText?: boolean;
}> = ({ size = 56, darkText = false }) => {
  const iconBox = Math.round(size * 1.15);
  return (
    <div
      style={{
        display: 'inline-flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: Math.round(size * 0.26),
        direction: 'ltr',
      }}
    >
      <div
        style={{
          width: iconBox,
          height: iconBox,
          borderRadius: Math.round(iconBox * 0.28),
          background: `linear-gradient(145deg, ${BRAND.blueLight} 0%, ${BRAND.blue} 55%, #0D36BD 100%)`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: darkText
            ? '0 8px 22px rgba(20, 77, 255, 0.28)'
            : '0 12px 34px rgba(20, 77, 255, 0.5)',
        }}
      >
        <svg
          width={Math.round(iconBox * 0.62)}
          height={Math.round(iconBox * 0.62)}
          viewBox="0 0 40 40"
          fill="none"
        >
          <path
            d="M11 33V9.5C11 8.12 12.12 7 13.5 7H22.2C28.05 7 32.5 10.95 32.5 16.5C32.5 22.05 28.05 26 22.2 26H16.8V33H11Z"
            fill="#FFFFFF"
          />
          <rect
            x="16.8"
            y="12.4"
            width="5.6"
            height="8.2"
            rx="4.1"
            fill={BRAND.blue}
          />
          <circle cx="29.5" cy="30.2" r="3.4" fill="#93C5FD" />
        </svg>
      </div>
      <span
        style={{
          fontFamily: FONT_FAMILY,
          fontWeight: 900,
          fontSize: size,
          lineHeight: 1,
          letterSpacing: '-0.035em',
          color: darkText ? BRAND.obsidian : BRAND.white,
          textShadow: darkText ? 'none' : '0 4px 20px rgba(0, 0, 0, 0.45)',
        }}
      >
        paymob
      </span>
    </div>
  );
};

/* ============================================================================
 * Pure Editorial Caption Line (Zero Box, Pure Crisp White, Smooth Spring)
 * ========================================================================== */
const EditorialCaption: React.FC<{
  lines: string[];
  localFrame: number;
  lineDelays?: number[];
  fontSize?: number;
  bottom?: number;
}> = ({ lines, localFrame, lineDelays = [0, 8], fontSize = 68, bottom = 310 }) => {
  const { fps } = useVideoConfig();
  return (
    <div
      style={{
        position: 'absolute',
        left: 72,
        right: 72,
        bottom,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        direction: 'rtl',
        textAlign: 'center',
        pointerEvents: 'none',
        zIndex: 30,
      }}
    >
      {lines.map((line, i) => {
        const delay = lineDelays[i] ?? i * 8;
        const p = spring({
          frame: Math.max(0, localFrame - delay),
          fps,
          config: { damping: 16, stiffness: 190, mass: 0.7 },
        });
        const y = interpolate(p, [0, 1], [36, 0]);
        const opacity = interpolate(localFrame - delay, [0, 7], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        return (
          <div
            key={i}
            style={{
              fontFamily: FONT_FAMILY,
              fontWeight: 900,
              fontSize,
              lineHeight: 1.24,
              color: BRAND.white,
              textShadow: EDITORIAL_SHADOW,
              transform: `translateY(${y}px)`,
              opacity,
              letterSpacing: '-0.01em',
            }}
          >
            {line}
          </div>
        );
      })}
    </div>
  );
};

/* ============================================================================
 * Soft Lower Caption Contrast Scrim (Keeps upper native app 100% pure & crisp)
 * ========================================================================== */
const LowerCaptionScrim: React.FC<{ height?: number; maxAlpha?: number }> = ({
  height = 620,
  maxAlpha = 0.92,
}) => (
  <div
    style={{
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      height,
      background: `linear-gradient(180deg, rgba(10,14,26,0) 0%, rgba(10,14,26,${maxAlpha * 0.72}) 46%, rgba(10,14,26,${maxAlpha}) 100%)`,
      pointerEvents: 'none',
      zIndex: 20,
    }}
  />
);

/* ============================================================================
 * Crisp Animated Vector Cursor for Native UI Taps
 * ========================================================================== */
const VectorCursor: React.FC<{
  x: number;
  y: number;
  opacity: number;
  clicking?: boolean;
}> = ({ x, y, opacity, clicking = false }) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      opacity,
      transform: `scale(${clicking ? 0.85 : 1})`,
      transformOrigin: 'top left',
      filter: 'drop-shadow(0 8px 18px rgba(0, 0, 0, 0.42))',
      pointerEvents: 'none',
      zIndex: 40,
    }}
  >
    <svg width="50" height="56" viewBox="0 0 36 42" fill="none">
      <path
        d="M4 3L31 21.5L18.5 23.8L12.8 36.5L4 3Z"
        fill="#FFFFFF"
        stroke="#0A0E1A"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);

/* ============================================================================
 * SCENE 1 & 2 (f0 - f104): FULL-SCREEN 1080x1920 NATIVE WHATSAPP CHAT
 * Beat 1 (0-67):   "العميل خلاص اقتنع وعايز يدفع دلوقتي"
 * Beat 2 (67-104): "تبعتله رقم حساب؟"
 * ========================================================================== */
const Scene1And2WhatsAppPain: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isBeat2 = frame >= 67;
  const beat2Frame = Math.max(0, frame - 67);

  // Subtle living macro-drift on the full-screen native WhatsApp canvas
  const canvasScale = interpolate(frame, [0, 104], [1.0, 1.028], {
    extrapolateRight: 'clamp',
  });

  const b1 = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 14, stiffness: 185 },
  });
  const b2 = spring({
    frame: Math.max(0, frame - 68),
    fps,
    config: { damping: 15, stiffness: 185 },
  });
  const ghostIn = interpolate(frame, [80, 90], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ ...WA_WALLPAPER_STYLE, overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${canvasScale})`,
          transformOrigin: '50% 35%',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Edge-to-Edge Native WhatsApp Top Bar */}
        <FullScreenWhatsAppHeader
          contactName="أحمد — عميل جديد"
          statusText={isBeat2 ? 'آخر ظهور منذ ساعتين' : 'متصل الآن'}
          isOnline={!isBeat2}
        />

        {/* Open Edge-to-Edge WhatsApp Chat Area — Generous Breathing Space */}
        <div
          style={{
            flex: 1,
            padding: '54px 48px 0',
            display: 'flex',
            flexDirection: 'column',
            gap: 34,
            direction: 'rtl',
          }}
        >
          {/* Minimal Borderless Date Text */}
          <div
            style={{
              alignSelf: 'center',
              fontFamily: FONT_FAMILY,
              fontWeight: 700,
              fontSize: 23,
              color: '#8696A0',
              letterSpacing: '0.02em',
              marginBottom: 14,
            }}
          >
            اليوم
          </div>

          {/* Incoming Customer Bubble (#202C33) */}
          <div
            style={{
              alignSelf: 'flex-start',
              maxWidth: '84%',
              backgroundColor: BRAND.waIncoming,
              borderRadius: '26px 6px 26px 26px',
              padding: '28px 34px 18px',
              boxShadow: '0 6px 20px rgba(0, 0, 0, 0.28)',
              transform: `translateY(${interpolate(b1, [0, 1], [32, 0])}px) scale(${interpolate(b1, [0, 1], [0.93, 1])})`,
              opacity: interpolate(frame, [5, 13], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
            }}
          >
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontWeight: 700,
                fontSize: 42,
                lineHeight: 1.4,
                color: '#E9EDEF',
                marginBottom: 12,
              }}
            >
              تمام جاهز أدفع دلوقتي
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'flex-end',
                fontFamily: FONT_FAMILY,
                fontWeight: 400,
                fontSize: 22,
                color: '#8696A0',
              }}
            >
              9:14 م
            </div>
          </div>

          {/* Outgoing Merchant Green Bubble (#005C4B) — Beat 2 */}
          {isBeat2 && (
            <div
              style={{
                alignSelf: 'flex-end',
                maxWidth: '86%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-end',
                gap: 20,
                transform: `translateY(${interpolate(b2, [0, 1], [32, 0])}px) scale(${interpolate(b2, [0, 1], [0.93, 1])})`,
                opacity: interpolate(beat2Frame, [0, 7], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                }),
              }}
            >
              <div
                style={{
                  backgroundColor: BRAND.waOutgoing,
                  borderRadius: '6px 26px 26px 26px',
                  padding: '28px 34px 18px',
                  boxShadow: '0 6px 22px rgba(0, 0, 0, 0.3)',
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_FAMILY,
                    fontWeight: 700,
                    fontSize: 36,
                    color: '#E9EDEF',
                    marginBottom: 16,
                  }}
                >
                  حوّل على رقم الحساب ده:
                </div>
                <div
                  style={{
                    fontFamily: FONT_FAMILY,
                    fontWeight: 700,
                    fontSize: 31,
                    color: '#D1FAE5',
                    direction: 'ltr',
                    letterSpacing: '0.04em',
                    marginBottom: 16,
                  }}
                >
                  EG49 0002 0001 5670 0019
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    gap: 10,
                  }}
                >
                  <span
                    style={{
                      fontFamily: FONT_FAMILY,
                      fontWeight: 400,
                      fontSize: 22,
                      color: 'rgba(233, 237, 239, 0.72)',
                    }}
                  >
                    9:15 م
                  </span>
                  <WhatsAppTicks color={BRAND.waReadBlue} size={26} />
                </div>
              </div>

              {/* Clean Borderless Read Status (NO pill box!) */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  paddingLeft: 10,
                  opacity: ghostIn,
                  transform: `translateY(${interpolate(ghostIn, [0, 1], [10, 0])}px)`,
                }}
              >
                <WhatsAppTicks color={BRAND.waReadBlue} size={24} />
                <span
                  style={{
                    fontFamily: FONT_FAMILY,
                    fontWeight: 700,
                    fontSize: 26,
                    color: '#8696A0',
                  }}
                >
                  تمت القراءة منذ ساعتين
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Subtle Bottom Native WhatsApp Input Strip */}
        <FullScreenWhatsAppInputBar />
      </div>

      <LowerCaptionScrim height={620} maxAlpha={0.88} />

      {/* Pure White Editorial Narration Captions (Zero Box) */}
      {!isBeat2 ? (
        <EditorialCaption
          lines={['العميل خلاص اقتنع', 'وعايز يدفع دلوقتي']}
          localFrame={frame}
          lineDelays={[0, 28]}
          fontSize={70}
          bottom={310}
        />
      ) : (
        <EditorialCaption
          lines={['تبعتله رقم حساب؟']}
          localFrame={beat2Frame}
          lineDelays={[0]}
          fontSize={76}
          bottom={330}
        />
      )}
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 3 (f104 - f172): Beat 3 — "يستنى، ينسى، ويقفل الشات"
 * Full-screen WhatsApp softly blurs & dims into obsidian — ZERO floating cards
 * ========================================================================== */
const Scene3GhostedFade: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const waOpacity = interpolate(frame, [0, 48], [0.34, 0.08], {
    extrapolateRight: 'clamp',
  });
  const waBlur = interpolate(frame, [0, 40], [4, 18], {
    extrapolateRight: 'clamp',
  });

  const words = [
    { text: 'يستنى..', start: 0 },
    { text: 'ينسى..', start: 19 },
    { text: 'ويقفل الشات', start: 38 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.obsidian, overflow: 'hidden' }}>
      {/* Dimming & Blurring Full-Screen WhatsApp Background */}
      <AbsoluteFill
        style={{
          ...WA_WALLPAPER_STYLE,
          opacity: waOpacity,
          filter: `blur(${waBlur}px)`,
        }}
      >
        <FullScreenWhatsAppHeader
          contactName="أحمد — عميل جديد"
          statusText="آخر ظهور منذ ساعتين"
          isOnline={false}
        />
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(10,14,26,0.38) 0%, rgba(5,8,16,0.92) 100%)',
        }}
      />

      {/* Centered Pure-White Kinetic Beat Stack */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          padding: '0 80px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 26,
          direction: 'rtl',
          textAlign: 'center',
        }}
      >
        {words.map((w, idx) => {
          const active = frame >= w.start;
          const p = spring({
            frame: Math.max(0, frame - w.start),
            fps,
            config: { damping: 14, stiffness: 210, mass: 0.7 },
          });
          const nextStarted = idx < words.length - 1 && frame >= words[idx + 1].start;
          const opacity = !active ? 0 : nextStarted ? 0.5 : 1;
          const scale = !active
            ? 0.88
            : nextStarted
              ? 0.94
              : interpolate(p, [0, 1], [0.88, 1.02]);
          const y = interpolate(p, [0, 1], [42, 0]);
          return (
            <div
              key={idx}
              style={{
                fontFamily: FONT_FAMILY,
                fontWeight: 900,
                fontSize: idx === 2 ? 88 : 80,
                lineHeight: 1.2,
                color: BRAND.white,
                textShadow: EDITORIAL_SHADOW,
                opacity,
                transform: `translateY(${y}px) scale(${scale})`,
              }}
            >
              {w.text}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 4 (f172 - f241): Beat 4 — "وتضيع بيعة كانت في إيدك"
 * Pure full-bleed pm_packing.jpg + pure crisp white typography ONLY (ZERO pills!)
 * ========================================================================== */
const Scene4LostSale: React.FC = () => {
  const frame = useCurrentFrame();

  const imgScale = interpolate(frame, [0, 69], [1.05, 1.15], {
    extrapolateRight: 'clamp',
  });
  const whipX = interpolate(frame, [0, 6], [-50, 0], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.obsidian, overflow: 'hidden' }}>
      <Img
        src={staticFile('clips/pm_packing.jpg')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `translateX(${whipX}px) scale(${imgScale})`,
          filter: 'saturate(0.45) contrast(1.06) brightness(0.76) hue-rotate(-6deg)',
        }}
      />

      <LowerCaptionScrim height={720} maxAlpha={0.94} />

      <EditorialCaption
        lines={['وتضيع بيعة', 'كانت في إيدك']}
        localFrame={frame}
        lineDelays={[0, 18]}
        fontSize={76}
        bottom={315}
      />
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 5 (f241 - f344): Beat 5 — "مع باي موب، في ثانية واحدة تبعتله لينك دفع على واتساب"
 * FULL-SCREEN 1080x1920 NATIVE WHATSAPP + ONE ULTRA-CLEAN PAYMOB LINK MESSAGE
 * ZERO nested boxes/cards!
 * ========================================================================== */
const Scene5PaymobLink: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const flashOpacity = interpolate(frame, [0, 3, 10], [0.85, 0.9, 0], {
    extrapolateRight: 'clamp',
  });

  const canvasScale = interpolate(frame, [0, 103], [1.0, 1.028], {
    extrapolateRight: 'clamp',
  });

  const linkPop = spring({
    frame: Math.max(0, frame - 16),
    fps,
    config: { damping: 14, stiffness: 180 },
  });

  // Cursor glides directly onto the clickable blue Paymob link (paymob.link/order-842)
  const cursorOpacity = interpolate(frame, [62, 69, 98, 102], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cursorT = interpolate(frame, [62, 84], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const cursorX = interpolate(cursorT, [0, 1], [820, 600]);
  const cursorY = interpolate(cursorT, [0, 1], [1020, 695]);
  const isClicking = frame >= 84 && frame <= 95;
  const rippleProgress = interpolate(frame, [84, 99], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const isSecondPhrase = frame >= 46;

  return (
    <AbsoluteFill style={{ ...WA_WALLPAPER_STYLE, overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${canvasScale})`,
          transformOrigin: '50% 40%',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <FullScreenWhatsAppHeader
          contactName="أحمد — عميل جديد"
          statusText="متصل الآن"
          isOnline
        />

        {/* Open Edge-to-Edge WhatsApp Chat Canvas — Only 2 Ultra-Clean Messages */}
        <div
          style={{
            flex: 1,
            padding: '54px 48px 0',
            display: 'flex',
            flexDirection: 'column',
            gap: 34,
            direction: 'rtl',
          }}
        >
          <div
            style={{
              alignSelf: 'center',
              fontFamily: FONT_FAMILY,
              fontWeight: 700,
              fontSize: 23,
              color: '#8696A0',
              marginBottom: 14,
            }}
          >
            اليوم
          </div>

          {/* Incoming Customer Bubble */}
          <div
            style={{
              alignSelf: 'flex-start',
              maxWidth: '82%',
              backgroundColor: BRAND.waIncoming,
              borderRadius: '26px 6px 26px 26px',
              padding: '24px 32px 16px',
              boxShadow: '0 6px 18px rgba(0, 0, 0, 0.25)',
            }}
          >
            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontWeight: 700,
                fontSize: 38,
                color: '#E9EDEF',
                marginBottom: 10,
              }}
            >
              تمام جاهز أدفع دلوقتي
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'flex-end',
                fontFamily: FONT_FAMILY,
                fontWeight: 400,
                fontSize: 21,
                color: '#8696A0',
              }}
            >
              9:14 م
            </div>
          </div>

          {/* Outgoing Green WhatsApp Bubble — Ultra-Clean Native Link Preview (ZERO heavy nested boxes!) */}
          <div
            style={{
              alignSelf: 'flex-end',
              width: '84%',
              backgroundColor: BRAND.waOutgoing,
              borderRadius: '6px 26px 26px 26px',
              padding: '26px 32px 18px',
              boxShadow: '0 8px 26px rgba(0, 0, 0, 0.32)',
              transform: `translateY(${interpolate(linkPop, [0, 1], [34, 0])}px) scale(${interpolate(linkPop, [0, 1], [0.92, 1])})`,
              opacity: interpolate(frame, [15, 23], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
              position: 'relative',
            }}
          >
            {/* Native WhatsApp Link Preview Strip (thin left/right accent line only, no nested box) */}
            <div
              style={{
                borderRight: `5px solid ${BRAND.blueLight}`,
                paddingRight: 20,
                marginBottom: 20,
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <PaymobWordmark size={30} />
              </div>
              <div
                style={{
                  fontFamily: FONT_FAMILY,
                  fontWeight: 900,
                  fontSize: 40,
                  color: BRAND.white,
                  lineHeight: 1.2,
                }}
              >
                رابط دفع فوري · 2,450 ج.م
              </div>
            </div>

            {/* Clickable Blue Link Text */}
            <div
              style={{
                position: 'relative',
                display: 'inline-block',
                marginBottom: 12,
                transform: `scale(${isClicking ? 0.97 : 1})`,
              }}
            >
              {rippleProgress > 0 && (
                <div
                  style={{
                    position: 'absolute',
                    left: '40%',
                    top: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: 40 + rippleProgress * 220,
                    height: 40 + rippleProgress * 220,
                    borderRadius: '50%',
                    background: 'rgba(147, 197, 253, 0.36)',
                    opacity: 1 - rippleProgress,
                  }}
                />
              )}
              <span
                style={{
                  fontFamily: FONT_FAMILY,
                  fontWeight: 700,
                  fontSize: 34,
                  color: '#7DD3FC',
                  textDecoration: 'underline',
                  textUnderlineOffset: '6px',
                  direction: 'ltr',
                  display: 'inline-block',
                }}
              >
                paymob.link/order-842
              </span>
            </div>

            {/* Message Line + Timestamp + Blue Read Double Ticks */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 14,
              }}
            >
              <span
                style={{
                  fontFamily: FONT_FAMILY,
                  fontWeight: 700,
                  fontSize: 30,
                  color: '#E9EDEF',
                }}
              >
                اتفضل ادفع من هنا في ثانية
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span
                  style={{
                    fontFamily: FONT_FAMILY,
                    fontWeight: 400,
                    fontSize: 21,
                    color: 'rgba(233, 237, 239, 0.72)',
                  }}
                >
                  9:15 م
                </span>
                <WhatsAppTicks color={BRAND.waReadBlue} size={24} />
              </div>
            </div>
          </div>
        </div>

        <FullScreenWhatsAppInputBar />
      </div>

      {/* Animated Cursor tapping paymob.link/order-842 */}
      <VectorCursor
        x={cursorX}
        y={cursorY}
        opacity={cursorOpacity}
        clicking={isClicking}
      />

      <LowerCaptionScrim height={620} maxAlpha={0.88} />

      {!isSecondPhrase ? (
        <EditorialCaption
          lines={['مع باي موب', 'في ثانية واحدة']}
          localFrame={frame}
          lineDelays={[0, 20]}
          fontSize={72}
          bottom={310}
        />
      ) : (
        <EditorialCaption
          lines={['تبعتله لينك دفع', 'على واتساب']}
          localFrame={frame - 46}
          lineDelays={[0, 14]}
          fontSize={72}
          bottom={310}
        />
      )}

      {flashOpacity > 0.01 && (
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 50% 50%, #FFFFFF 0%, ${BRAND.blueLight} 35%, ${BRAND.blue} 85%)`,
            opacity: flashOpacity,
            pointerEvents: 'none',
            zIndex: 50,
          }}
        />
      )}
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 6 (f344 - f423): Beat 6 — "يدفع بالفيزا، المحفظة، أو أبل باي"
 * FULL-SCREEN 1080x1920 NATIVE MINIMALIST WHITE PAYMOB CHECKOUT (EDGE-TO-EDGE!)
 * ZERO floating boxes, ZERO nested cards — hairline 1px dividers only!
 * ========================================================================== */
const Scene6CheckoutFullScreen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterY = interpolate(
    spring({ frame, fps, config: { damping: 16, stiffness: 180 } }),
    [0, 1],
    [40, 0]
  );

  // Synced to exact VO phrases: Visa (0-29), Wallet (30-51), Apple Pay (52-78)
  const activeIdx = frame < 29 ? 0 : frame < 51 ? 1 : 2;
  const isPayButtonTapped = frame >= 64;
  const isSuccess = frame >= 70;
  const successPop = spring({
    frame: Math.max(0, frame - 70),
    fps,
    config: { damping: 13, stiffness: 200 },
  });

  const rows = [
    {
      title: 'Visa / Mastercard',
      sub: 'بطاقة ائتمان أو خصم مباشر',
      ltr: true,
      icon: (
        <svg width="44" height="32" viewBox="0 0 42 30" fill="none">
          <rect
            x="1.5"
            y="1.5"
            width="39"
            height="27"
            rx="5.5"
            stroke="#0A0E1A"
            strokeWidth="2.4"
          />
          <rect x="2" y="8" width="38" height="4.5" fill="#0A0E1A" />
          <circle cx="29" cy="20" r="3.4" fill={BRAND.blue} />
          <circle cx="33.5" cy="20" r="3.4" fill="#60A5FA" />
        </svg>
      ),
    },
    {
      title: 'المحفظة الإلكترونية',
      sub: 'فودافون كاش · أورنج · إي آند',
      ltr: false,
      icon: (
        <svg width="40" height="36" viewBox="0 0 38 34" fill="none">
          <rect
            x="2"
            y="5"
            width="34"
            height="25"
            rx="6.5"
            stroke="#0A0E1A"
            strokeWidth="2.4"
          />
          <path
            d="M25 14H35V22H25C22.8 22 21 20.2 21 18C21 15.8 22.8 14 25 14Z"
            fill={BRAND.blue}
          />
          <circle cx="26" cy="18" r="1.8" fill="#FFFFFF" />
        </svg>
      ),
    },
    {
      title: 'Apple Pay',
      sub: 'دفع فوري بضغطة واحدة',
      ltr: true,
      icon: (
        <svg width="34" height="40" viewBox="0 0 32 38" fill="none">
          <path
            d="M24.2 20.1C24.2 16.4 27.2 14.5 27.3 14.4C25.6 11.9 23 11.6 22.1 11.5C19.9 11.3 17.8 12.8 16.7 12.8C15.6 12.8 13.9 11.5 12.1 11.6C9.7 11.6 7.5 13 6.3 15.1C3.8 19.4 5.7 25.8 8.1 29.3C9.3 31 10.7 32.9 12.5 32.8C14.3 32.7 15 31.7 17.1 31.7C19.2 31.7 19.8 32.8 21.7 32.8C23.6 32.8 24.8 31.1 26 29.4C27.4 27.4 27.9 25.4 28 25.3C27.9 25.2 24.2 23.8 24.2 20.1Z"
            fill="#0A0E1A"
          />
          <path
            d="M20.6 8.9C21.6 7.7 22.3 6 22.1 4.3C20.6 4.4 18.8 5.3 17.8 6.5C16.9 7.5 16.1 9.3 16.3 10.9C17.9 11 19.6 10.1 20.6 8.9Z"
            fill="#0A0E1A"
          />
        </svg>
      ),
    },
  ];

  // Smooth cursor stepping cleanly down the 3 hairline list rows -> Pay Now button
  const stage = frame < 28 ? 0 : frame < 50 ? 1 : frame < 60 ? 2 : 3;
  const targets = [
    { x: 520, y: 695 },
    { x: 520, y: 860 },
    { x: 520, y: 1025 },
    { x: 520, y: 1215 },
  ];
  const stageStart = stage === 0 ? 0 : stage === 1 ? 26 : stage === 2 ? 48 : 58;
  const moveP = spring({
    frame: Math.max(0, frame - stageStart),
    fps,
    config: { damping: 16, stiffness: 195 },
  });
  const cx = interpolate(
    moveP,
    [0, 1],
    [targets[Math.max(0, stage - 1)].x, targets[stage].x]
  );
  const cy = interpolate(
    moveP,
    [0, 1],
    [targets[Math.max(0, stage - 1)].y, targets[stage].y]
  );
  const isTap =
    (frame >= 10 && frame <= 15) ||
    (frame >= 35 && frame <= 40) ||
    (frame >= 54 && frame <= 58) ||
    (frame >= 64 && frame <= 70);

  return (
    <AbsoluteFill style={{ backgroundColor: '#FFFFFF', overflow: 'hidden' }}>
      {/* Full-Screen Native Minimalist White Paymob Checkout */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `translateY(${enterY}px)`,
          display: 'flex',
          flexDirection: 'column',
          direction: 'rtl',
        }}
      >
        {/* Top Clean Header (Edge-to-Edge with 1px hairline) */}
        <div
          style={{
            paddingTop: 158,
            paddingBottom: 34,
            paddingLeft: 76,
            paddingRight: 76,
            borderBottom: '1px solid #E5E7EB',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <PaymobWordmark size={46} darkText />
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              fontFamily: FONT_FAMILY,
              fontWeight: 700,
              fontSize: 24,
              color: '#16A34A',
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2L4 5.5V11.5C4 16.8 7.4 21.6 12 23C16.6 21.6 20 16.8 20 11.5V5.5L12 2Z"
                fill="#16A34A"
              />
              <path
                d="M8.5 12.2L10.8 14.5L15.8 9.5"
                stroke="#FFFFFF"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            دفع آمن
          </div>
        </div>

        {/* Hero Amount Section (Generous Minimalist Whitespace) */}
        <div
          style={{
            padding: '54px 76px 46px',
            textAlign: 'center',
            borderBottom: '1px solid #E5E7EB',
          }}
        >
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontWeight: 700,
              fontSize: 28,
              color: '#64748B',
              marginBottom: 12,
            }}
          >
            المبلغ المطلوب
          </div>
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontWeight: 900,
              fontSize: 94,
              lineHeight: 1.05,
              color: BRAND.obsidian,
              letterSpacing: '-0.025em',
            }}
          >
            2,450 ج.م
          </div>
        </div>

        {/* 3 Borderless Payment List Rows (Hairline 1px dividers ONLY — ZERO boxes!) */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {rows.map((r, idx) => {
            const selected = idx === activeIdx;
            return (
              <div
                key={idx}
                style={{
                  padding: '38px 76px',
                  borderBottom: '1px solid #E5E7EB',
                  backgroundColor: selected ? 'rgba(20, 77, 255, 0.055)' : '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
                  <div
                    style={{
                      width: 56,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {r.icon}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <span
                      style={{
                        fontFamily: FONT_FAMILY,
                        fontWeight: 900,
                        fontSize: 36,
                        color: selected ? BRAND.blue : BRAND.obsidian,
                        direction: r.ltr ? 'ltr' : 'rtl',
                        textAlign: 'right',
                      }}
                    >
                      {r.title}
                    </span>
                    <span
                      style={{
                        fontFamily: FONT_FAMILY,
                        fontWeight: 400,
                        fontSize: 24,
                        color: '#64748B',
                      }}
                    >
                      {r.sub}
                    </span>
                  </div>
                </div>

                {/* Minimal Native iOS Radio Indicator */}
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: '50%',
                    border: selected ? 'none' : '2.5px solid #CBD5E1',
                    backgroundColor: selected ? BRAND.blue : 'transparent',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {selected && (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M5 12.5L10 17.5L19.5 7"
                        stroke="#FFFFFF"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Single Sleek Full-Width Primary Button: ادفع الآن */}
        <div style={{ padding: '44px 76px 0' }}>
          <div
            style={{
              width: '100%',
              height: 94,
              borderRadius: 20,
              backgroundColor: isPayButtonTapped ? '#0D36BD' : BRAND.blue,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `scale(${isPayButtonTapped ? 0.98 : 1})`,
              boxShadow: '0 14px 36px rgba(20, 77, 255, 0.3)',
            }}
          >
            <span
              style={{
                fontFamily: FONT_FAMILY,
                fontWeight: 900,
                fontSize: 38,
                color: BRAND.white,
              }}
            >
              ادفع الآن
            </span>
          </div>
        </div>
      </div>

      {/* Full-Screen Instant Payment Success Overlay on final beat */}
      {isSuccess && (
        <AbsoluteFill
          style={{
            backgroundColor: '#FFFFFF',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            paddingBottom: 300,
            gap: 28,
            zIndex: 15,
            opacity: interpolate(frame, [70, 74], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          <div
            style={{
              width: 146,
              height: 146,
              borderRadius: '50%',
              backgroundColor: BRAND.green,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `scale(${interpolate(successPop, [0, 1], [0.5, 1])})`,
              boxShadow: '0 20px 50px rgba(22, 163, 74, 0.35)',
            }}
          >
            <svg width="76" height="76" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 12.5L10 17.5L19.5 7"
                stroke="#FFFFFF"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontWeight: 900,
              fontSize: 52,
              color: BRAND.obsidian,
              direction: 'rtl',
            }}
          >
            تم الدفع بنجاح
          </div>
        </AbsoluteFill>
      )}

      {/* Smooth Vector Cursor */}
      {!isSuccess && (
        <VectorCursor
          x={cx}
          y={cy}
          opacity={interpolate(frame, [4, 10], [0, 1], { extrapolateRight: 'clamp' })}
          clicking={isTap}
        />
      )}

      {/* Clean Lower Scrim (below y=1340 so the entire white checkout UI stays spotless) */}
      <LowerCaptionScrim height={560} maxAlpha={0.94} />

      <EditorialCaption
        lines={['يدفع بالفيزا، المحفظة', 'أو أبل باي']}
        localFrame={frame}
        lineDelays={[0, 44]}
        fontSize={68}
        bottom={280}
      />
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 7 (f423 - f473): Beat 7 — "والفلوس توصلك فوراً"
 * FULL-SCREEN 1080x1920 NATIVE CIB EGYPT (البنك التجاري الدولي) BANK APP
 * Edge-to-edge royal navy #004B87 top half + #F37021 thin orange line +
 * clean white lower half with hairline-divided Paymob deposit row — ZERO BOXES!
 * ========================================================================== */
const Scene7CibFullScreen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Live animated balance counter: 48,250.00 -> 50,700.00 ج.م
  const balanceVal = interpolate(frame, [6, 26], [48250, 50700], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const formattedBalance = Math.round(balanceVal).toLocaleString('en-US') + '.00';

  const txPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14, stiffness: 195 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#FFFFFF', overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          direction: 'rtl',
        }}
      >
        {/* TOP HALF: Edge-to-Edge Authentic CIB Deep Royal Navy (#004B87) */}
        <div
          style={{
            width: '100%',
            background: `linear-gradient(170deg, #005AA3 0%, ${BRAND.cibNavy} 58%, ${BRAND.cibNavyDark} 100%)`,
            paddingTop: 165,
            paddingBottom: 78,
            paddingLeft: 76,
            paddingRight: 76,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* Top Brand Row: Official CIB Wordmark + Orange Accent + Arabic Title (NO pill box!) */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 42,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                direction: 'ltr',
              }}
            >
              <div
                style={{
                  width: 11,
                  height: 46,
                  borderRadius: 99,
                  backgroundColor: BRAND.cibOrange,
                }}
              />
              <span
                style={{
                  fontFamily: FONT_FAMILY,
                  fontWeight: 900,
                  fontSize: 54,
                  lineHeight: 1,
                  color: '#FFFFFF',
                  letterSpacing: '0.06em',
                }}
              >
                CIB
              </span>
            </div>

            <span
              style={{
                fontFamily: FONT_FAMILY,
                fontWeight: 700,
                fontSize: 28,
                color: 'rgba(255, 255, 255, 0.88)',
              }}
            >
              البنك التجاري الدولي
            </span>
          </div>

          {/* Account Subtitle */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              marginBottom: 56,
            }}
          >
            <span
              style={{
                fontFamily: FONT_FAMILY,
                fontWeight: 700,
                fontSize: 28,
                color: '#BAE6FD',
              }}
            >
              حساب الشركة
            </span>
            <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: 24 }}>·</span>
            <span
              style={{
                fontFamily: FONT_FAMILY,
                fontWeight: 700,
                fontSize: 26,
                color: '#BAE6FD',
                direction: 'ltr',
                letterSpacing: '0.08em',
              }}
            >
              **** 4821
            </span>
          </div>

          {/* Live Animated Balance Block */}
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontWeight: 700,
              fontSize: 30,
              color: 'rgba(255, 255, 255, 0.74)',
              marginBottom: 14,
            }}
          >
            الرصيد المتاح
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: 18,
            }}
          >
            <span
              style={{
                fontFamily: FONT_FAMILY,
                fontWeight: 900,
                fontSize: 94,
                lineHeight: 1.05,
                color: '#FFFFFF',
                direction: 'ltr',
                letterSpacing: '-0.02em',
              }}
            >
              {formattedBalance}
            </span>
            <span
              style={{
                fontFamily: FONT_FAMILY,
                fontWeight: 900,
                fontSize: 42,
                color: '#BAE6FD',
              }}
            >
              ج.م
            </span>
          </div>
        </div>

        {/* Signature CIB Thin Full-Width Orange Accent Line (#F37021) */}
        <div
          style={{
            width: '100%',
            height: 7,
            background: `linear-gradient(90deg, ${BRAND.cibOrange} 0%, #FB923C 50%, ${BRAND.cibOrange} 100%)`,
          }}
        />

        {/* LOWER HALF: Clean Edge-to-Edge White Canvas + Hairline-Divided Rows (ZERO boxes!) */}
        <div
          style={{
            flex: 1,
            backgroundColor: '#FFFFFF',
            paddingTop: 52,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div
            style={{
              padding: '0 76px 26px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span
              style={{
                fontFamily: FONT_FAMILY,
                fontWeight: 900,
                fontSize: 32,
                color: '#0F172A',
              }}
            >
              آخر الحركات
            </span>
            <span
              style={{
                fontFamily: FONT_FAMILY,
                fontWeight: 700,
                fontSize: 24,
                color: BRAND.cibNavy,
              }}
            >
              اليوم
            </span>
          </div>

          {/* Hairline-Divided Row 1: Instant Paymob Settlement */}
          <div
            style={{
              padding: '34px 76px',
              borderTop: '1px solid #E5E7EB',
              borderBottom: '1px solid #E5E7EB',
              backgroundColor: '#F0FDF4',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              transform: `translateY(${interpolate(txPop, [0, 1], [-22, 0])}px)`,
              opacity: interpolate(frame, [7, 14], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: '50%',
                  backgroundColor: BRAND.green,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 12.5L10 17.5L19.5 7"
                    stroke="#FFFFFF"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <span
                  style={{
                    fontFamily: FONT_FAMILY,
                    fontWeight: 900,
                    fontSize: 36,
                    color: '#0F172A',
                  }}
                >
                  Paymob · تسوية فورية
                </span>
                <span
                  style={{
                    fontFamily: FONT_FAMILY,
                    fontWeight: 700,
                    fontSize: 24,
                    color: '#15803D',
                  }}
                >
                  تم الإيداع فوراً · الآن
                </span>
              </div>
            </div>

            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontWeight: 900,
                fontSize: 40,
                color: BRAND.green,
                direction: 'ltr',
                whiteSpace: 'nowrap',
              }}
            >
              + 2,450.00 ج.م
            </div>
          </div>

          {/* Hairline-Divided Row 2: Subtle Context Row */}
          <div
            style={{
              padding: '32px 76px',
              borderBottom: '1px solid #E5E7EB',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: '50%',
                  backgroundColor: '#EFF6FF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 5V19M12 19L7 14M12 19L17 14"
                    stroke={BRAND.cibNavy}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <span
                  style={{
                    fontFamily: FONT_FAMILY,
                    fontWeight: 700,
                    fontSize: 31,
                    color: '#334155',
                  }}
                >
                  تحويل إنستاباي
                </span>
                <span
                  style={{
                    fontFamily: FONT_FAMILY,
                    fontWeight: 400,
                    fontSize: 22,
                    color: '#64748B',
                  }}
                >
                  اليوم · مقيد بالحساب
                </span>
              </div>
            </div>

            <div
              style={{
                fontFamily: FONT_FAMILY,
                fontWeight: 700,
                fontSize: 32,
                color: '#0D9488',
                direction: 'ltr',
                whiteSpace: 'nowrap',
              }}
            >
              + 1,800.00 ج.م
            </div>
          </div>
        </div>
      </div>

      {/* Seamless Lower Scrim (keeps CIB upper UI & transaction rows 100% pure white!) */}
      <LowerCaptionScrim height={560} maxAlpha={0.94} />

      <EditorialCaption
        lines={['والفلوس توصلك فوراً']}
        localFrame={frame}
        lineDelays={[0]}
        fontSize={74}
        bottom={285}
      />
    </AbsoluteFill>
  );
};

/* ============================================================================
 * SCENE 8 (f473 - f670): Beats 8-10 — Pure Full-Bleed Paymob Outro
 * ZERO pill border around 19079 — pure crisp white typography + clean breathing space!
 * ========================================================================== */
const Scene8Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bgScale = interpolate(frame, [0, 197], [1.04, 1.14], {
    extrapolateRight: 'clamp',
  });

  const subAIn = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 170 },
  });
  const subAOut = interpolate(frame, [50, 62], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const subAExitY = interpolate(frame, [50, 62], [0, -34], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const lockupIn = spring({
    frame: Math.max(0, frame - 60),
    fps,
    config: { damping: 14, stiffness: 155, mass: 0.85 },
  });
  const ctaLineIn = spring({
    frame: Math.max(0, frame - 65),
    fps,
    config: { damping: 15, stiffness: 170 },
  });
  const hotlineIn = spring({
    frame: Math.max(0, frame - 104),
    fps,
    config: { damping: 13, stiffness: 175 },
  });
  const urlIn = interpolate(frame, [118, 132], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const glowPulse = 0.42 + Math.sin(frame * 0.08) * 0.06;

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.obsidian, overflow: 'hidden' }}>
      <Loop durationInFrames={80}>
        <OffthreadVideo
          src={staticFile('clips/pm_cairo_sunset.mp4')}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${bgScale})`,
            opacity: 0.42,
            filter: 'saturate(1.1) brightness(0.75) contrast(1.08)',
          }}
        />
      </Loop>

      <AbsoluteFill
        style={{
          backdropFilter: 'blur(22px)',
          WebkitBackdropFilter: 'blur(22px)',
          background: `radial-gradient(ellipse 80% 56% at 50% 48%, rgba(20, 77, 255, ${glowPulse}) 0%, rgba(10, 14, 26, 0.78) 65%, rgba(6, 9, 18, 0.94) 100%)`,
        }}
      />

      {frame < 66 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            padding: '0 84px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 24,
            direction: 'rtl',
            textAlign: 'center',
            opacity: interpolate(subAIn, [0, 1], [0, 1]) * subAOut,
            transform: `translateY(${interpolate(subAIn, [0, 1], [34, 0]) + subAExitY}px)`,
          }}
        >
          <div style={{ marginBottom: 14, opacity: 0.92 }}>
            <PaymobWordmark size={46} />
          </div>
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontWeight: 900,
              fontSize: 78,
              lineHeight: 1.24,
              color: BRAND.white,
              textShadow: EDITORIAL_SHADOW,
            }}
          >
            متخسرش عميل تاني
          </div>
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontWeight: 900,
              fontSize: 78,
              lineHeight: 1.24,
              color: BRAND.white,
              textShadow: EDITORIAL_SHADOW,
            }}
          >
            في آخر خطوة
          </div>
        </div>
      )}

      {frame >= 58 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            padding: '0 80px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 46,
            direction: 'rtl',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              transform: `translateY(${interpolate(lockupIn, [0, 1], [36, 0])}px) scale(${interpolate(lockupIn, [0, 1], [0.88, 1])})`,
              opacity: interpolate(frame, [59, 68], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
            }}
          >
            <PaymobWordmark size={96} />
          </div>

          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontWeight: 900,
              fontSize: 66,
              lineHeight: 1.25,
              color: BRAND.white,
              textShadow: EDITORIAL_SHADOW,
              transform: `translateY(${interpolate(ctaLineIn, [0, 1], [30, 0])}px)`,
              opacity: interpolate(frame, [64, 73], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
            }}
          >
            ابدأ مع باي موب دلوقتي
          </div>

          {/* Pure Clean Giant 19079 — ZERO pill/box border! */}
          <div
            style={{
              transform: `translateY(${interpolate(hotlineIn, [0, 1], [34, 0])}px) scale(${interpolate(hotlineIn, [0, 1], [0.88, 1])})`,
              opacity: interpolate(frame, [103, 112], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 24,
              direction: 'ltr',
            }}
          >
            <svg width="52" height="52" viewBox="0 0 24 24" fill="none">
              <path
                d="M6.62 10.79C8.06 13.62 10.38 15.94 13.21 17.38L15.41 15.18C15.69 14.9 16.08 14.82 16.43 14.93C17.55 15.3 18.75 15.5 20 15.5C20.55 15.5 21 15.95 21 16.5V20C21 20.55 20.55 21 20 21C10.61 21 3 13.39 3 4C3 3.45 3.45 3 4 3H7.5C8.05 3 8.5 3.45 8.5 4C8.5 5.25 8.7 6.45 9.07 7.57C9.18 7.92 9.1 8.31 8.82 8.59L6.62 10.79Z"
                fill="#FFFFFF"
              />
            </svg>
            <span
              style={{
                fontFamily: FONT_FAMILY,
                fontWeight: 900,
                fontSize: 108,
                lineHeight: 1,
                letterSpacing: '0.06em',
                color: BRAND.white,
                textShadow:
                  '0 0 42px rgba(20, 77, 255, 0.72), 0 8px 28px rgba(0, 0, 0, 0.5)',
              }}
            >
              19079
            </span>
          </div>

          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontWeight: 700,
              fontSize: 38,
              letterSpacing: '0.07em',
              color: 'rgba(255, 255, 255, 0.86)',
              direction: 'ltr',
              opacity: urlIn,
              transform: `translateY(${interpolate(urlIn, [0, 1], [16, 0])}px)`,
              textShadow: '0 4px 16px rgba(0, 0, 0, 0.45)',
            }}
          >
            paymob.com
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ============================================================================
 * MASTER COMPOSITION: Paymob Egypt B2B POV Commercial V2 (Zero-Box Full-Screen)
 * ========================================================================== */
export const PaymobComposition: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.obsidian, fontFamily: FONT_FAMILY }}>
      <FontStyles />

      {/* 100% PURE Cairo Voiceover ONLY */}
      <Audio src={staticFile('vo_paymob_eg.mp3')} volume={1} />

      {/* Beat 1 & 2: Full-Screen Native WhatsApp (f0 - f104) */}
      <Sequence from={0} durationInFrames={104}>
        <Scene1And2WhatsAppPain />
      </Sequence>

      {/* Beat 3: Full-Screen WhatsApp Dim & Kinetic Stack (f104 - f172) */}
      <Sequence from={104} durationInFrames={68}>
        <Scene3GhostedFade />
      </Sequence>

      {/* Beat 4: Full-Bleed Order Packing (f172 - f241) */}
      <Sequence from={172} durationInFrames={69}>
        <Scene4LostSale />
      </Sequence>

      {/* Beat 5: Full-Screen Native WhatsApp Paymob Link (f241 - f344) */}
      <Sequence from={241} durationInFrames={103}>
        <Scene5PaymobLink />
      </Sequence>

      {/* Beat 6: Full-Screen Native White Paymob Checkout (f344 - f423) */}
      <Sequence from={344} durationInFrames={79}>
        <Scene6CheckoutFullScreen />
      </Sequence>

      {/* Beat 7: Full-Screen Native CIB Egypt Bank App (f423 - f473) */}
      <Sequence from={423} durationInFrames={50}>
        <Scene7CibFullScreen />
      </Sequence>

      {/* Beats 8-10: Pure Full-Bleed Paymob Outro (f473 - f670) */}
      <Sequence from={473} durationInFrames={197}>
        <Scene8Outro />
      </Sequence>
    </AbsoluteFill>
  );
};
