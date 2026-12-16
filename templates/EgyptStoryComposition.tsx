import React from 'react';
import {
  AbsoluteFill,
  Audio,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { FontStyles } from './FontStyles';

/**
 * Pure crisp white (#FFFFFF) editorial Arabic typography — used on B-roll & closing scenes ONLY.
 * ZERO caption boxes, ZERO quotation marks, ZERO red/yellow color switching,
 * ZERO timers, ZERO page numbers. Respects TikTok/Reels safe zones.
 */
const EditorialCaption: React.FC<{
  line1: string;
  line2?: string;
  bottom?: number;
  line1Size?: number;
  line2Size?: number;
  duration: number;
  centered?: boolean;
}> = ({
  line1,
  line2,
  bottom = 415,
  line1Size = 72,
  line2Size = 64,
  duration,
  centered = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 215, mass: 0.7 },
  });

  const exitOpacity = interpolate(
    frame,
    [Math.max(0, duration - 6), Math.max(1, duration - 1)],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const translateY = interpolate(enter, [0, 1], [28, 0]);
  const scale = interpolate(enter, [0, 1], [0.95, 1]);
  const opacity = centered ? enter : Math.min(enter, exitOpacity);

  return (
    <div
      style={{
        position: 'absolute',
        left: 88,
        right: centered ? 88 : 132,
        ...(centered
          ? { top: 0, bottom: 0 }
          : { bottom }),
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        direction: 'rtl',
        opacity,
        transform: `translateY(${translateY}px) scale(${scale})`,
        pointerEvents: 'none',
        zIndex: 28,
      }}
    >
      <div
        style={{
          fontFamily: 'Alexandria, sans-serif',
          fontWeight: 900,
          fontSize: line1Size,
          lineHeight: 1.24,
          color: '#FFFFFF',
          textShadow:
            '0 10px 36px rgba(0,0,0,0.9), 0 2px 12px rgba(0,0,0,0.85)',
        }}
      >
        {line1}
      </div>
      {line2 ? (
        <div
          style={{
            fontFamily: 'Alexandria, sans-serif',
            fontWeight: centered ? 900 : 700,
            fontSize: line2Size,
            lineHeight: 1.28,
            color: '#FFFFFF',
            marginTop: 14,
            textShadow:
              '0 8px 32px rgba(0,0,0,0.9), 0 2px 10px rgba(0,0,0,0.85)',
          }}
        >
          {line2}
        </div>
      ) : null}
    </div>
  );
};

/** Subtle cinematic gradient vignette on B-roll scenes */
const BrollVignette: React.FC<{ strength?: number; fullDark?: number }> = ({
  strength = 0.74,
  fullDark = 0,
}) => (
  <AbsoluteFill
    style={{
      background:
        fullDark > 0
          ? `linear-gradient(180deg, rgba(6,8,12,${fullDark + 0.16}) 0%, rgba(6,8,12,${fullDark}) 46%, rgba(6,8,12,${fullDark + 0.24}) 100%)`
          : `linear-gradient(180deg, rgba(0,0,0,0.32) 0%, rgba(0,0,0,0.0) 24%, rgba(0,0,0,0.0) 52%, rgba(0,0,0,${strength}) 86%, rgba(0,0,0,0.88) 100%)`,
      pointerEvents: 'none',
      zIndex: 10,
    }}
  />
);

/** Face-free real moving Cairo B-roll video shot */
const BrollVideoShot: React.FC<{
  src: string;
  startFrom?: number;
  duration: number;
  zoomFrom?: number;
  zoomTo?: number;
  whipIn?: 'none' | 'left' | 'up';
  filter?: string;
  fullDark?: number;
}> = ({
  src,
  startFrom = 0,
  duration,
  zoomFrom = 1.03,
  zoomTo = 1.11,
  whipIn = 'none',
  filter = 'contrast(1.05) saturate(1.08)',
  fullDark = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = interpolate(frame, [0, duration], [zoomFrom, zoomTo], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const whip = spring({
    frame,
    fps,
    config: { damping: 17, stiffness: 250, mass: 0.6 },
  });

  let whipX = 0;
  let whipY = 0;
  if (whipIn === 'left') whipX = interpolate(whip, [0, 1], [140, 0]);
  if (whipIn === 'up') whipY = interpolate(whip, [0, 1], [120, 0]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#0A0A0C', overflow: 'hidden' }}>
      <div
        style={{
          width: '100%',
          height: '100%',
          transform: `translate3d(${whipX}px, ${whipY}px, 0) scale(${scale})`,
          filter,
        }}
      >
        <OffthreadVideo
          src={staticFile(src)}
          startFrom={startFrom}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </div>
      <BrollVignette fullDark={fullDark} />
    </AbsoluteFill>
  );
};

/**
 * Raw, full-frame 9:16 Egyptian comedy reaction shot WITH REAL ORIGINAL AUDIO.
 * STRICT RULE: ZERO explanation text, ZERO captions, ZERO badges underneath or over reactions.
 */
const RawReactionShot: React.FC<{
  src: string;
  startFrom?: number;
  duration: number;
  zoomFrom?: number;
  zoomTo?: number;
  shakeAtFrame?: number;
}> = ({
  src,
  startFrom = 0,
  duration,
  zoomFrom = 1.01,
  zoomTo = 1.06,
  shakeAtFrame,
}) => {
  const frame = useCurrentFrame();

  const scale = interpolate(frame, [0, duration], [zoomFrom, zoomTo], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  let shakeX = 0;
  let shakeY = 0;
  if (
    shakeAtFrame !== undefined &&
    frame >= shakeAtFrame &&
    frame < shakeAtFrame + 10
  ) {
    const t = frame - shakeAtFrame;
    const decay = 1 - t / 10;
    shakeX = Math.sin(t * 2.8) * 7 * decay;
    shakeY = Math.cos(t * 3.2) * 4 * decay;
  }

  return (
    <AbsoluteFill style={{ backgroundColor: '#000000', overflow: 'hidden' }}>
      <div
        style={{
          width: '100%',
          height: '100%',
          transform: `translate3d(${shakeX}px, ${shakeY}px, 0) scale(${scale})`,
        }}
      >
        <OffthreadVideo
          src={staticFile(src)}
          startFrom={startFrom}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

/**
 * BEAT 3: 100% Full-Screen Edge-to-Edge Native Facebook Egypt Sponsored Post (ZERO floating boxes/phone frames!)
 * Plays real moving HD video (`br_code.mp4`) inside the post media area and reveals the iconic
 * `2 (ماما وخالتو سعاد) · 0 تعليق · 0 مشاركة` punchline synced to VO part 2.
 */
const NativeFacebookEgyptAdScene: React.FC<{ duration: number }> = ({
  duration,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // VO part 2 timeline (relative to sequence start f393):
  // 0.00s - 2.15s (f0 - f64): "عدّى أسبوع، اتنين..."
  // 2.25s - 4.53s (f67 - f136): "مفيش غير أمه وخالته اللي عملوله لايك!"
  const likesPop = spring({
    frame: Math.max(0, frame - 66),
    fps,
    config: { damping: 13, stiffness: 220, mass: 0.7 },
  });

  const likeScale = frame >= 66 ? interpolate(likesPop, [0, 1], [0.82, 1]) : 0.92;
  const videoZoom = interpolate(frame, [0, duration], [1.02, 1.1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Subtle realistic scroll-settle entrance (first 10 frames)
  const settleY = interpolate(
    spring({ frame, fps, config: { damping: 18, stiffness: 200, mass: 0.7 } }),
    [0, 1],
    [48, 0]
  );

  const showTwoLikes = frame >= 66;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#F0F2F5',
        direction: 'rtl',
        fontFamily: 'Alexandria, sans-serif',
        overflow: 'hidden',
      }}
    >
      {/* Edge-to-edge full-screen Facebook mobile app surface */}
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          transform: `translateY(${settleY}px)`,
        }}
      >
        {/* Top native Facebook App Bar (respects top safe zone cleanly) */}
        <div
          style={{
            backgroundColor: '#FFFFFF',
            paddingTop: 150,
            paddingBottom: 24,
            paddingLeft: 44,
            paddingRight: 44,
            display: 'flex',
            flexDirection: 'row-reverse',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '2px solid #E4E6EB',
          }}
        >
          <div
            style={{
              fontFamily: 'Alexandria, sans-serif',
              fontWeight: 900,
              fontSize: 54,
              color: '#1877F2',
              letterSpacing: '-1.5px',
              direction: 'ltr',
            }}
          >
            facebook
          </div>
          <div style={{ display: 'flex', gap: 18 }}>
            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: 999,
                backgroundColor: '#F0F2F5',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                <circle cx="11" cy="11" r="7" stroke="#050505" strokeWidth="2.5" />
                <path d="M16.5 16.5L21 21" stroke="#050505" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </div>
            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: 999,
                backgroundColor: '#F0F2F5',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="32" height="32" viewBox="0 0 24 24" fill="#050505">
                <path d="M12 2C6.48 2 2 6.14 2 11.25c0 2.9 1.45 5.49 3.72 7.18V22l3.4-1.87c.91.25 1.88.39 2.88.39 5.52 0 10-4.14 10-9.27C22 6.14 17.52 2 12 2zm1.03 12.46l-2.55-2.72-4.97 2.72 5.47-5.81 2.61 2.72 4.91-2.72-5.47 5.81z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Full-width feed divider */}
        <div style={{ height: 16, backgroundColor: '#E4E6EB' }} />

        {/* Full-width Edge-to-Edge Sponsored Post */}
        <div
          style={{
            backgroundColor: '#FFFFFF',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* Post Header */}
          <div
            style={{
              padding: '28px 40px 20px 40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
              {/* Minimalist generic brand avatar (ZERO real brand name!) */}
              <div
                style={{
                  width: 84,
                  height: 84,
                  borderRadius: 999,
                  background: 'linear-gradient(135deg, #1E293B 0%, #334155 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg width="42" height="42" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M6 7h12l-1 13H7L6 7z"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9 7V5a3 3 0 016 0v2"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <div
                  style={{
                    fontWeight: 900,
                    fontSize: 38,
                    color: '#050505',
                    lineHeight: 1.2,
                  }}
                >
                  براندك الجديد
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    marginTop: 6,
                    fontWeight: 400,
                    fontSize: 28,
                    color: '#65676B',
                  }}
                >
                  <span>إعلان ممول</span>
                  <span>·</span>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="#65676B">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
                  </svg>
                </div>
              </div>
            </div>
            <div style={{ fontSize: 42, color: '#65676B', letterSpacing: 4 }}>
              •••
            </div>
          </div>

          {/* Post Caption Copy */}
          <div
            style={{
              padding: '0 40px 26px 40px',
              fontWeight: 700,
              fontSize: 36,
              color: '#050505',
              lineHeight: 1.45,
            }}
          >
            لوجو جديد وموقع جاهز وتغليف شيك — اطلب دلوقتي والتوصيل لحد باب البيت
          </div>

          {/* Edge-to-Edge Real Moving HD Video Media (ZERO static photos!) */}
          <div
            style={{
              width: '100%',
              height: 760,
              backgroundColor: '#0C0E14',
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                transform: `scale(${videoZoom})`,
              }}
            >
              <OffthreadVideo
                src={staticFile('clips/br_code.mp4')}
                startFrom={30}
                muted
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
            </div>
            {/* Subtle week counter progression pill inside bottom-right of video? NO timers/boxes — keep video 100% pure! */}
          </div>

          {/* Native Facebook Sponsored CTA Strip (Edge-to-Edge) */}
          <div
            style={{
              backgroundColor: '#F0F2F5',
              padding: '22px 40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '2px solid #E4E6EB',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ fontSize: 26, color: '#65676B', fontWeight: 400 }}>
                متجر أونلاين · القاهرة
              </div>
              <div style={{ fontSize: 34, color: '#050505', fontWeight: 900, marginTop: 4 }}>
                أحدث تشكيلة متاحة الآن
              </div>
            </div>
            <div
              style={{
                backgroundColor: '#E4E6EB',
                color: '#050505',
                fontWeight: 700,
                fontSize: 30,
                padding: '16px 34px',
                borderRadius: 12,
              }}
            >
              تسوق الآن
            </div>
          </div>

          {/* THE COMEDIC PUNCHLINE: Facebook Reaction Bar (2 Likes: ماما وخالتو سعاد · 0 تعليق · 0 مشاركة) */}
          <div
            style={{
              padding: '30px 40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '2px solid #E4E6EB',
              backgroundColor: '#FFFFFF',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                transform: `scale(${likeScale})`,
                transformOrigin: 'right center',
              }}
            >
              {/* Official Facebook Blue Thumbs-Up Circle */}
              <div
                style={{
                  width: 54,
                  height: 54,
                  borderRadius: 999,
                  backgroundColor: '#1877F2',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 12px rgba(24,119,242,0.35)',
                }}
              >
                <svg width="30" height="30" viewBox="0 0 24 24" fill="#FFFFFF">
                  <path d="M2 21h4V9H2v12zm20-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L13.17 1 6.59 7.59C6.22 7.95 6 8.45 6 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z" />
                </svg>
              </div>
              <div
                style={{
                  fontWeight: 900,
                  fontSize: showTwoLikes ? 36 : 32,
                  color: '#050505',
                }}
              >
                {showTwoLikes ? '2  (ماما وخالتو سعاد)' : 'عدّى أسبوع.. اتنين'}
              </div>
            </div>

            <div
              style={{
                fontWeight: 700,
                fontSize: 30,
                color: '#65676B',
              }}
            >
              0 تعليق · 0 مشاركة
            </div>
          </div>

          {/* Native Facebook Action Buttons Row */}
          <div
            style={{
              padding: '24px 48px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-around',
              color: '#65676B',
              fontWeight: 700,
              fontSize: 32,
            }}
          >
            <div>أعجبني</div>
            <div>تعليق</div>
            <div>مشاركة</div>
          </div>
        </div>

        {/* Clean Feed Footer Continuation (pads TikTok/Reels bottom UI safe zone cleanly) */}
        <div style={{ flex: 1, backgroundColor: '#F0F2F5' }} />
      </div>
    </AbsoluteFill>
  );
};

/**
 * BEAT 5: 100% Full-Screen Edge-to-Edge Native TikTok Egypt Viral Ad Feed (ZERO floating boxes/phone frames!)
 * Plays real moving HD Cairo video (`br_phone.mp4` -> `br_citadel.mp4`) with authentic minimal
 * right-side TikTok engagement rail animating smoothly up to 48.2K likes + clean bottom-left Arabic sponsor CTA.
 */
const NativeTikTokEgyptAdScene: React.FC<{ duration: number }> = ({
  duration,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Animate viral engagement numbers smoothly during the 2nd half ("في أول ثانيتين!")
  const surgeProgress = interpolate(frame, [55, 165], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const likesVal = (1.2 + surgeProgress * 47.0).toFixed(1);
  const commentsVal = (0.1 + surgeProgress * 1.3).toFixed(1);
  const sharesVal = (0.2 + surgeProgress * 2.9).toFixed(1);

  const heartPulse =
    frame > 85 ? 1 + Math.sin((frame - 85) * 0.35) * 0.08 : 1;

  const uiEnter = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 190, mass: 0.7 },
  });

  // Cut cleanly from hands_phone_bokeh (f0-87) to cairo_skyline_citadel (f87-187)
  const isSecondClip = frame >= 87;

  return (
    <AbsoluteFill style={{ backgroundColor: '#000000', overflow: 'hidden' }}>
      {/* Edge-to-Edge Real Moving HD Cairo Video */}
      {!isSecondClip ? (
        <BrollVideoShot
          src="clips/br_phone.mp4"
          startFrom={0}
          duration={87}
          zoomFrom={1.03}
          zoomTo={1.11}
          whipIn="up"
          filter="contrast(1.06) saturate(1.1) brightness(0.92)"
        />
      ) : (
        <BrollVideoShot
          src="clips/br_citadel.mp4"
          startFrom={0}
          duration={duration - 87}
          zoomFrom={1.03}
          zoomTo={1.12}
          whipIn="left"
          filter="contrast(1.07) saturate(1.14) brightness(0.95)"
        />
      )}

      {/* Subtle Native TikTok Top Tabs ("أتابع | لك") inside top safe zone */}
      <div
        style={{
          position: 'absolute',
          top: 165,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 40,
          direction: 'rtl',
          zIndex: 22,
          opacity: uiEnter * 0.9,
          fontFamily: 'Alexandria, sans-serif',
        }}
      >
        <div
          style={{
            fontSize: 34,
            fontWeight: 700,
            color: 'rgba(255,255,255,0.68)',
            textShadow: '0 2px 10px rgba(0,0,0,0.65)',
          }}
        >
          أتابع
        </div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              fontSize: 36,
              fontWeight: 900,
              color: '#FFFFFF',
              textShadow: '0 2px 12px rgba(0,0,0,0.75)',
            }}
          >
            لك
          </div>
          <div
            style={{
              width: 44,
              height: 5,
              borderRadius: 99,
              backgroundColor: '#FFFFFF',
              marginTop: 8,
            }}
          />
        </div>
      </div>

      {/* Authentic Minimal Native TikTok Right-Side Engagement Rail (animating up smoothly) */}
      <div
        style={{
          position: 'absolute',
          right: 34,
          bottom: 430,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 38,
          zIndex: 24,
          opacity: uiEnter,
          fontFamily: 'Alexandria, sans-serif',
        }}
      >
        {/* Heart / Likes (animates to 48.2K) */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <div
            style={{
              transform: `scale(${heartPulse})`,
              filter: 'drop-shadow(0 4px 14px rgba(0,0,0,0.65))',
            }}
          >
            <svg width="68" height="68" viewBox="0 0 24 24" fill="#FE2C55">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
          <div
            style={{
              fontSize: 28,
              fontWeight: 900,
              color: '#FFFFFF',
              textShadow: '0 2px 10px rgba(0,0,0,0.85)',
            }}
          >
            {likesVal}K
          </div>
        </div>

        {/* Comments (animates to 1.4K) */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <div style={{ filter: 'drop-shadow(0 4px 14px rgba(0,0,0,0.65))' }}>
            <svg width="64" height="64" viewBox="0 0 24 24" fill="#FFFFFF">
              <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />
            </svg>
          </div>
          <div
            style={{
              fontSize: 28,
              fontWeight: 900,
              color: '#FFFFFF',
              textShadow: '0 2px 10px rgba(0,0,0,0.85)',
            }}
          >
            {commentsVal}K
          </div>
        </div>

        {/* Share (animates to 3.1K) */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <div style={{ filter: 'drop-shadow(0 4px 14px rgba(0,0,0,0.65))' }}>
            <svg width="64" height="64" viewBox="0 0 24 24" fill="#FFFFFF">
              <path d="M14 9V5l7 7-7 7v-4.1c-5 0-8.5 1.6-11 5.1 1-5 4-10 11-11z" />
            </svg>
          </div>
          <div
            style={{
              fontSize: 28,
              fontWeight: 900,
              color: '#FFFFFF',
              textShadow: '0 2px 10px rgba(0,0,0,0.85)',
            }}
          >
            {sharesVal}K
          </div>
        </div>
      </div>

      {/* Clean Minimal Bottom-Left TikTok Arabic Sponsor Caption ("إعلان · اطلب الآن") */}
      <div
        style={{
          position: 'absolute',
          left: 44,
          bottom: 345,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: 10,
          direction: 'rtl',
          zIndex: 24,
          opacity: uiEnter,
          fontFamily: 'Alexandria, sans-serif',
        }}
      >
        <div
          style={{
            fontSize: 30,
            fontWeight: 700,
            color: 'rgba(255,255,255,0.9)',
            textShadow: '0 2px 12px rgba(0,0,0,0.85)',
          }}
        >
          إعلان · اطلب الآن
        </div>
      </div>

      {/* Pure Crisp White Editorial Captions (mid-center safe zone, zero overlap with TikTok UI) */}
      <Sequence from={0} durationInFrames={87}>
        <EditorialCaption
          line1="الإعلان مش شكل حلو"
          line2="وخلاص"
          bottom={690}
          duration={87}
          line1Size={68}
          line2Size={68}
        />
      </Sequence>
      <Sequence from={87} durationInFrames={58}>
        <EditorialCaption
          line1="لازم يمسك عين الزبون"
          bottom={690}
          duration={58}
          line1Size={68}
        />
      </Sequence>
      <Sequence from={145} durationInFrames={42}>
        <EditorialCaption
          line1="في أول ثانيتين"
          bottom={690}
          duration={42}
          line1Size={78}
        />
      </Sequence>
    </AbsoluteFill>
  );
};

export const EgyptStoryComposition: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0A0A0C' }}>
      <FontStyles />

      {/* =====================================================================
          BEAT 1 (0.00s - 10.00s | f0 - f300): VO PART 1
          1A (f0-f105): Real moving Cairo bridge traffic (br_cairo.mp4)
          1B (f105-f300): Real moving website/code screen (br_code.mp4)
      ===================================================================== */}
      <Sequence from={0} durationInFrames={300}>
        <Audio src={staticFile('audio/vo_part1.mp3')} />
      </Sequence>

      <Sequence from={0} durationInFrames={105}>
        <BrollVideoShot
          src="clips/br_cairo.mp4"
          startFrom={0}
          duration={105}
          zoomFrom={1.03}
          zoomTo={1.11}
          filter="contrast(1.05) saturate(1.1) brightness(0.95)"
        />
      </Sequence>
      <Sequence from={0} durationInFrames={64}>
        <EditorialCaption
          line1="واحد صاحبي فتح"
          line2="براند أونلاين"
          duration={64}
          line1Size={74}
          line2Size={68}
        />
      </Sequence>
      <Sequence from={65} durationInFrames={40}>
        <EditorialCaption
          line1="وصرف كل اللي معاه"
          duration={40}
          line1Size={70}
        />
      </Sequence>

      <Sequence from={105} durationInFrames={195}>
        <BrollVideoShot
          src="clips/br_code.mp4"
          startFrom={0}
          duration={195}
          zoomFrom={1.03}
          zoomTo={1.13}
          whipIn="left"
          filter="contrast(1.07) saturate(1.08) brightness(0.92)"
        />
      </Sequence>
      <Sequence from={106} durationInFrames={45}>
        <EditorialCaption
          line1="على لوجو وموقع"
          duration={45}
          line1Size={72}
        />
      </Sequence>
      <Sequence from={151} durationInFrames={55}>
        <EditorialCaption
          line1="وبوكسات شكلها تحفة"
          duration={55}
          line1Size={70}
        />
      </Sequence>
      <Sequence from={206} durationInFrames={94}>
        <EditorialCaption
          line1="وفاكر هيصحى الصبح"
          line2="يلاقي ألف أوردر مستنيينه"
          duration={94}
          line1Size={66}
          line2Size={60}
        />
      </Sequence>

      {/* =====================================================================
          BEAT 2 (10.00s - 13.10s | f300 - f393): REACTION #1 — Mohamed Tharwat
          WITH REAL ORIGINAL AUDIO ("يا رب صبّحنا وربّحنا وبين عبادك ما تفضحنا")
          VO PAUSED! ZERO TEXT UNDERNEATH!
      ===================================================================== */}
      <Sequence from={300} durationInFrames={93}>
        <RawReactionShot
          src="clips/rx1_dream.mp4"
          startFrom={0}
          duration={93}
          zoomFrom={1.01}
          zoomTo={1.06}
        />
      </Sequence>

      {/* =====================================================================
          BEAT 3 (13.10s - 17.63s | f393 - f529): VO PART 2
          Full-Screen Edge-to-Edge Native Facebook Egypt Sponsored Post
          ("عدّى أسبوع، اتنين... مفيش غير أمه وخالته اللي عملوله لايك!")
      ===================================================================== */}
      <Sequence from={393} durationInFrames={136}>
        <Audio src={staticFile('audio/vo_part2.mp3')} />
        <NativeFacebookEgyptAdScene duration={136} />
      </Sequence>

      {/* =====================================================================
          BEAT 4 (17.63s - 20.13s | f529 - f604): REACTION #2 — Mohamed Henedy
          WITH REAL ORIGINAL CRYING AUDIO! VO PAUSED! ZERO TEXT UNDERNEATH!
      ===================================================================== */}
      <Sequence from={529} durationInFrames={75}>
        <RawReactionShot
          src="clips/rx2_shock.mp4"
          startFrom={0}
          duration={75}
          zoomFrom={1.02}
          zoomTo={1.08}
          shakeAtFrame={14}
        />
      </Sequence>

      {/* =====================================================================
          BEAT 5 (20.13s - 26.37s | f604 - f791): VO PART 3
          Full-Screen Edge-to-Edge Native TikTok Egypt Viral Ad Feed
          ("لحد ما فهم إن الإعلان مش شكل حلو وخلاص، الإعلان لازم يمسك عين الزبون في أول ثانيتين!")
      ===================================================================== */}
      <Sequence from={604} durationInFrames={187}>
        <Audio src={staticFile('audio/vo_part3.mp3')} />
        <NativeTikTokEgyptAdScene duration={187} />
      </Sequence>

      {/* =====================================================================
          BEAT 6 (26.37s - 28.87s | f791 - f866): REACTION #3 — Adel Imam
          WITH REAL ORIGINAL KNOWING LAUGH AUDIO! VO PAUSED! ZERO TEXT UNDERNEATH!
      ===================================================================== */}
      <Sequence from={791} durationInFrames={75}>
        <RawReactionShot
          src="clips/rx3_smirk.mp4"
          startFrom={0}
          duration={75}
          zoomFrom={1.01}
          zoomTo={1.06}
        />
      </Sequence>

      {/* =====================================================================
          BEAT 7 (28.87s - 32.77s | f866 - f983): DEDICATED CLOSING QUESTION SCREEN
          VO PART 4 ("بالذمة، تعرف كام واحد ماشي بنفس التفكير ده؟") + 0.8s hold
          Over real moving Cairo Nile Corniche Sunset (br_corniche.mp4) with sleek dark vignette
      ===================================================================== */}
      <Sequence from={866} durationInFrames={117}>
        <Audio src={staticFile('audio/vo_part4.mp3')} />
        <BrollVideoShot
          src="clips/br_corniche.mp4"
          startFrom={0}
          duration={117}
          zoomFrom={1.03}
          zoomTo={1.1}
          filter="contrast(1.06) saturate(1.12) brightness(0.76) blur(2px)"
          fullDark={0.44}
        />
        <EditorialCaption
          line1="بالذمة، تعرف كام واحد"
          line2="ماشي بنفس التفكير ده؟"
          duration={117}
          line1Size={72}
          line2Size={68}
          centered
        />
      </Sequence>
    </AbsoluteFill>
  );
};
