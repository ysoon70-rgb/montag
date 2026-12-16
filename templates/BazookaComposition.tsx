import React from 'react';
import {
  AbsoluteFill,
  Audio,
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

/**
 * Clean, agency-grade pure-white Arabic kinetic typography.
 * ZERO boxes, ZERO quotation marks, ZERO tacky red/yellow color switching.
 */
const CleanCaption: React.FC<{
  line1: string;
  line2?: string;
  bigNumber?: string;
  bottom?: number;
  line1Size?: number;
  line2Size?: number;
  duration: number;
}> = ({
  line1,
  line2,
  bigNumber,
  bottom = 330,
  line1Size = 74,
  line2Size = 52,
  duration,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 210, mass: 0.7 },
  });

  const exitOpacity = interpolate(
    frame,
    [Math.max(0, duration - 6), Math.max(1, duration - 1)],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const translateY = interpolate(enter, [0, 1], [34, 0]);
  const scale = interpolate(enter, [0, 1], [0.94, 1]);
  const opacity = Math.min(enter, exitOpacity);

  return (
    <div
      style={{
        position: 'absolute',
        left: 64,
        right: 64,
        bottom,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        direction: 'rtl',
        opacity,
        transform: `translateY(${translateY}px) scale(${scale})`,
        pointerEvents: 'none',
        zIndex: 25,
      }}
    >
      {bigNumber ? (
        <div
          style={{
            fontFamily: 'Alexandria, sans-serif',
            fontWeight: 900,
            fontSize: 106,
            lineHeight: 1.16,
            color: '#FFFFFF',
            letterSpacing: '-1px',
            textShadow:
              '0 10px 34px rgba(0,0,0,0.85), 0 2px 10px rgba(0,0,0,0.78)',
            marginBottom: 22,
          }}
        >
          {bigNumber}
        </div>
      ) : null}
      <div
        style={{
          fontFamily: 'Alexandria, sans-serif',
          fontWeight: 900,
          fontSize: line1Size,
          lineHeight: 1.18,
          color: '#FFFFFF',
          textShadow:
            '0 10px 32px rgba(0,0,0,0.85), 0 2px 10px rgba(0,0,0,0.8)',
        }}
      >
        {line1}
      </div>
      {line2 ? (
        <div
          style={{
            fontFamily: 'Alexandria, sans-serif',
            fontWeight: 700,
            fontSize: line2Size,
            lineHeight: 1.25,
            color: 'rgba(255,255,255,0.92)',
            marginTop: 10,
            textShadow:
              '0 8px 28px rgba(0,0,0,0.85), 0 2px 8px rgba(0,0,0,0.8)',
          }}
        >
          {line2}
        </div>
      ) : null}
    </div>
  );
};

/** Subtle bottom + top cinematic gradient vignette so pure white text pops effortlessly */
const CinematicVignette: React.FC<{ strength?: number }> = ({
  strength = 0.72,
}) => (
  <AbsoluteFill
    style={{
      background: `linear-gradient(180deg, rgba(0,0,0,0.34) 0%, rgba(0,0,0,0.0) 24%, rgba(0,0,0,0.0) 56%, rgba(0,0,0,${strength}) 88%, rgba(0,0,0,0.88) 100%)`,
      pointerEvents: 'none',
      zIndex: 10,
    }}
  />
);

/** Crisp brief camera flash for rhythmic punch cuts */
const FlashOverlay: React.FC<{ peak?: number }> = ({ peak = 0.34 }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 2, 7], [peak, peak * 0.55, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  if (opacity <= 0.005) return null;
  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#FFFFFF',
        opacity,
        pointerEvents: 'none',
        zIndex: 40,
      }}
    />
  );
};

/** Dynamic real-video shot wrapper with whip-pan entrance + smooth continuous zoom/pan motion */
const RealVideoShot: React.FC<{
  src: string;
  startFrom?: number;
  duration: number;
  zoomFrom?: number;
  zoomTo?: number;
  panXFrom?: number;
  panXTo?: number;
  whipIn?: 'none' | 'left' | 'right' | 'up';
  filter?: string;
  flash?: boolean;
  shakeAtFrame?: number;
}> = ({
  src,
  startFrom = 0,
  duration,
  zoomFrom = 1.03,
  zoomTo = 1.13,
  panXFrom = 0,
  panXTo = 0,
  whipIn = 'none',
  filter = 'contrast(1.06) saturate(1.12)',
  flash = false,
  shakeAtFrame,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = interpolate(frame, [0, duration], [zoomFrom, zoomTo], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const panX = interpolate(frame, [0, duration], [panXFrom, panXTo], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Fast snappy whip-pan entrance over first 7 frames
  const whipProgress = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 260, mass: 0.6 },
  });
  let whipX = 0;
  let whipY = 0;
  if (whipIn === 'left') whipX = interpolate(whipProgress, [0, 1], [180, 0]);
  if (whipIn === 'right') whipX = interpolate(whipProgress, [0, 1], [-180, 0]);
  if (whipIn === 'up') whipY = interpolate(whipProgress, [0, 1], [160, 0]);

  // Optional subtle comedic micro-shake on punchline beat
  let shakeX = 0;
  let shakeY = 0;
  if (shakeAtFrame !== undefined && frame >= shakeAtFrame && frame < shakeAtFrame + 12) {
    const t = frame - shakeAtFrame;
    const decay = 1 - t / 12;
    shakeX = Math.sin(t * 2.6) * 9 * decay;
    shakeY = Math.cos(t * 3.1) * 5 * decay;
  }

  return (
    <AbsoluteFill style={{ backgroundColor: '#0C0C0E', overflow: 'hidden' }}>
      <div
        style={{
          width: '100%',
          height: '100%',
          transform: `translate3d(${panX + whipX + shakeX}px, ${whipY + shakeY}px, 0) scale(${scale})`,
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
      <CinematicVignette />
      {flash ? <FlashOverlay /> : null}
    </AbsoluteFill>
  );
};

/** Dynamic handheld smartphone POV photo shot (for 2-tiny-pieces censored box) */
const HandheldPhotoShot: React.FC<{
  src: string;
  duration: number;
  zoomFrom?: number;
  zoomTo?: number;
  panYFrom?: number;
  panYTo?: number;
  whipIn?: 'none' | 'left' | 'right' | 'up';
  filter?: string;
  shakeAtFrame?: number;
}> = ({
  src,
  duration,
  zoomFrom = 1.04,
  zoomTo = 1.24,
  panYFrom = 10,
  panYTo = -55,
  whipIn = 'left',
  filter = 'saturate(0.76) contrast(1.06) brightness(0.94)',
  shakeAtFrame,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = interpolate(frame, [0, duration], [zoomFrom, zoomTo], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const panY = interpolate(frame, [0, duration], [panYFrom, panYTo], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Realistic subtle smartphone handheld micro-sway
  const handX = Math.sin(frame * 0.19) * 5 + Math.cos(frame * 0.37) * 2.5;
  const handY = Math.cos(frame * 0.23) * 4;
  const handRot = Math.sin(frame * 0.15) * 0.65;

  const whipProgress = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 260, mass: 0.6 },
  });
  let whipX = 0;
  let whipY = 0;
  if (whipIn === 'left') whipX = interpolate(whipProgress, [0, 1], [190, 0]);
  if (whipIn === 'right') whipX = interpolate(whipProgress, [0, 1], [-190, 0]);
  if (whipIn === 'up') whipY = interpolate(whipProgress, [0, 1], [160, 0]);

  let shakeX = 0;
  let shakeY = 0;
  if (shakeAtFrame !== undefined && frame >= shakeAtFrame && frame < shakeAtFrame + 12) {
    const t = frame - shakeAtFrame;
    const decay = 1 - t / 12;
    shakeX = Math.sin(t * 2.6) * 10 * decay;
    shakeY = Math.cos(t * 3.1) * 6 * decay;
  }

  return (
    <AbsoluteFill style={{ backgroundColor: '#0C0C0E', overflow: 'hidden' }}>
      <div
        style={{
          width: '100%',
          height: '100%',
          transform: `translate3d(${handX + whipX + shakeX}px, ${panY + handY + whipY + shakeY}px, 0) scale(${scale}) rotate(${handRot}deg)`,
          filter,
        }}
      >
        <Img
          src={staticFile(src)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </div>
      <CinematicVignette />
    </AbsoluteFill>
  );
};

/** Subtle glass badge for top safe zone */
const FrostedTag: React.FC<{ label: string; top?: number }> = ({
  label,
  top = 195,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 200, mass: 0.7 },
  });
  return (
    <div
      style={{
        position: 'absolute',
        top,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        zIndex: 25,
        opacity: pop,
        transform: `translateY(${interpolate(pop, [0, 1], [-16, 0])}px)`,
      }}
    >
      <div
        style={{
          padding: '12px 34px',
          borderRadius: 999,
          backgroundColor: 'rgba(14, 14, 16, 0.56)',
          border: '1px solid rgba(255, 255, 255, 0.22)',
          backdropFilter: 'blur(12px)',
          fontFamily: 'Alexandria, sans-serif',
          fontWeight: 700,
          fontSize: 34,
          color: '#FFFFFF',
          direction: 'rtl',
          letterSpacing: '0.2px',
          boxShadow: '0 10px 28px rgba(0,0,0,0.35)',
        }}
      >
        {label}
      </div>
    </div>
  );
};

/** Official Bazooka logo watermark floating gently in top safe zone */
const TopBrandLogo: React.FC<{ top?: number; width?: number }> = ({
  top = 155,
  width = 330,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 190, mass: 0.75 },
  });
  return (
    <div
      style={{
        position: 'absolute',
        top,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        zIndex: 25,
        opacity: enter,
        transform: `scale(${interpolate(enter, [0, 1], [0.88, 1])})`,
      }}
    >
      <Img
        src={staticFile('brand/bazooka_logo_2.png')}
        style={{
          width,
          height: 'auto',
          filter: 'drop-shadow(0 8px 22px rgba(0,0,0,0.72))',
        }}
      />
    </div>
  );
};

/** Beat 3: Live 50/50 Real Video Split-Screen Comparison (Competitor Top vs Bazooka Bottom) */
const LiveSplitScreenScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slam = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 230, mass: 0.7 },
  });

  const topY = interpolate(slam, [0, 1], [-180, 0]);
  const botY = interpolate(slam, [0, 1], [180, 0]);
  const lineScaleX = interpolate(slam, [0, 1], [0, 1]);
  const textScale = interpolate(slam, [0, 1], [0.85, 1]);
  const zoomTop = interpolate(frame, [0, 46], [1.06, 1.13]);
  const zoomBot = interpolate(frame, [0, 46], [1.05, 1.15]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#0C0C0E', overflow: 'hidden' }}>
      {/* TOP HALF: Censored empty competitor box with ONLY 2 tiny pieces (cool, dim) */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 1080,
          height: 960,
          overflow: 'hidden',
          transform: `translateY(${topY}px)`,
        }}
      >
        <Img
          src={staticFile('clips/comp_2tiny_pieces.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '50% 72%',
            transform: `scale(${zoomTop * 1.14})`,
            filter: 'saturate(0.45) brightness(0.72) contrast(1.06)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(0,0,0,0.34) 0%, rgba(0,0,0,0.06) 55%, rgba(0,0,0,0.58) 100%)',
          }}
        />
      </div>

      {/* BOTTOM HALF: Real Bazooka Mosahab Unboxing (warm, vibrant) */}
      <div
        style={{
          position: 'absolute',
          top: 960,
          left: 0,
          width: 1080,
          height: 960,
          overflow: 'hidden',
          transform: `translateY(${botY}px)`,
        }}
      >
        <OffthreadVideo
          src={staticFile('clips/clip_bz_unbox.mp4')}
          startFrom={12}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${zoomBot})`,
            filter: 'contrast(1.08) saturate(1.18) brightness(1.04)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(0deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.05) 55%, rgba(0,0,0,0.55) 100%)',
          }}
        />
      </div>

      {/* Razor-clean pure white divider line */}
      <div
        style={{
          position: 'absolute',
          top: 957,
          left: 0,
          width: 1080,
          height: 6,
          backgroundColor: '#FFFFFF',
          transform: `scaleX(${lineScaleX})`,
          boxShadow: '0 0 28px rgba(0,0,0,0.85)',
          zIndex: 20,
        }}
      />

      {/* Clean pure white centered punchline over soft dark horizon band (no box) */}
      <div
        style={{
          position: 'absolute',
          top: 840,
          left: 0,
          right: 0,
          height: 240,
          background:
            'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.76) 50%, rgba(0,0,0,0) 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 30,
          transform: `scale(${textScale})`,
          opacity: slam,
        }}
      >
        <div
          style={{
            fontFamily: 'Alexandria, sans-serif',
            fontWeight: 900,
            fontSize: 68,
            color: '#FFFFFF',
            direction: 'rtl',
            textShadow:
              '0 10px 34px rgba(0,0,0,0.95), 0 2px 12px rgba(0,0,0,0.9)',
          }}
        >
          ليه تضحك على نفسك
        </div>
      </div>
      <FlashOverlay peak={0.28} />
    </AbsoluteFill>
  );
};

/** Beat 10: Official Bazooka 7-Piece Mosahab Meal Hero + 200 EGP Price Reveal */
const MealOfferHeroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 170, mass: 0.75 },
  });
  const priceSpring = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 15, stiffness: 200, mass: 0.7 },
  });

  const floatY = Math.sin(frame * 0.14) * 10;
  const cardScale = interpolate(cardSpring, [0, 1], [0.76, 1.03]);
  const cardRotate = interpolate(cardSpring, [0, 1], [-4, 0]);
  const priceY = interpolate(priceSpring, [0, 1], [44, 0]);
  const bgPulse = interpolate(frame, [0, 56], [0.22, 0.36]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0D0D0F',
        overflow: 'hidden',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Ambient studio radial glow */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 44%, rgba(200, 16, 46, ${bgPulse}) 0%, rgba(13, 13, 15, 0.96) 68%)`,
        }}
      />

      {/* Official Bazooka Logo at Top */}
      <TopBrandLogo top={175} width={380} />

      {/* Real Live 7-Piece Bazooka Mosahab Box Showcase Card (Exact 7-piece box, zero 9-piece mismatch!) */}
      <div
        style={{
          position: 'absolute',
          top: 410,
          width: 780,
          height: 760,
          borderRadius: 42,
          overflow: 'hidden',
          border: '2px solid rgba(255,255,255,0.18)',
          boxShadow:
            '0 36px 84px rgba(0,0,0,0.82), 0 0 60px rgba(200,16,46,0.22)',
          transform: `translateY(${floatY}px) scale(${cardScale}) rotate(${cardRotate}deg)`,
          opacity: cardSpring,
        }}
      >
        <OffthreadVideo
          src={staticFile('clips/clip_bz_cheddar.mp4')}
          startFrom={4}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '50% 62%',
            filter: 'contrast(1.07) saturate(1.14)',
            transform: `scale(${interpolate(frame, [0, 56], [1.04, 1.12])})`,
          }}
        />
      </div>

      {/* Pure Crisp White Price Typography (NO gaudy yellow/red highlight boxes!) */}
      <div
        style={{
          position: 'absolute',
          bottom: 295,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          direction: 'rtl',
          opacity: priceSpring,
          transform: `translateY(${priceY}px)`,
        }}
      >
        <div
          style={{
            fontFamily: 'Alexandria, sans-serif',
            fontWeight: 900,
            fontSize: 108,
            lineHeight: 1.05,
            color: '#FFFFFF',
            textShadow: '0 10px 30px rgba(0,0,0,0.8)',
          }}
        >
          200 جنيه بس
        </div>
        <div
          style={{
            fontFamily: 'Alexandria, sans-serif',
            fontWeight: 700,
            fontSize: 42,
            color: 'rgba(255,255,255,0.82)',
            marginTop: 14,
          }}
        >
          وجبة مسحّب 7 قطع كاملة
        </div>
      </div>

      <FlashOverlay peak={0.3} />
    </AbsoluteFill>
  );
};

/** Beat 12: High-Energy Living Commercial Outro with Official Logo, Meal & 16455 */
const BazookaOutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoSpring = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 180, mass: 0.75 },
  });
  const cardSpring = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 15, stiffness: 170, mass: 0.8 },
  });
  const ctaSpring = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: { damping: 14, stiffness: 190, mass: 0.7 },
  });
  const hotlinePulse = 1 + Math.sin(frame * 0.16) * 0.028;
  const floatY = Math.sin(frame * 0.1) * 7;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0B0B0D',
        overflow: 'hidden',
        alignItems: 'center',
      }}
    >
      {/* Subtle dark moving real Bazooka footage behind outro so it stays alive */}
      <AbsoluteFill style={{ opacity: 0.2 }}>
        <Loop durationInFrames={90}>
          <OffthreadVideo
            src={staticFile('clips/clip_bz_unbox.mp4')}
            startFrom={0}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'blur(12px) saturate(1.1)',
              transform: `scale(${interpolate(frame, [0, 148], [1.08, 1.18])})`,
            }}
          />
        </Loop>
      </AbsoluteFill>

      {/* Rich studio vignette + subtle Bazooka crimson radial warmth */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(200, 16, 46, 0.28) 0%, rgba(11, 11, 13, 0.88) 65%, rgba(11, 11, 13, 0.98) 100%)',
        }}
      />

      {/* Official Bazooka Fried Chicken Wordmark */}
      <div
        style={{
          position: 'absolute',
          top: 230,
          opacity: logoSpring,
          transform: `translateY(${interpolate(logoSpring, [0, 1], [-30, 0])}px) scale(${interpolate(
            logoSpring,
            [0, 1],
            [0.88, 1]
          )})`,
        }}
      >
        <Img
          src={staticFile('brand/bazooka_logo_2.png')}
          style={{
            width: 580,
            height: 'auto',
            filter: 'drop-shadow(0 14px 36px rgba(0,0,0,0.7))',
          }}
        />
      </div>

      {/* Real Live Bazooka Mosahab Box Showcase Card (Zero 9-piece mismatch!) */}
      <div
        style={{
          position: 'absolute',
          top: 495,
          width: 720,
          height: 600,
          borderRadius: 38,
          overflow: 'hidden',
          border: '2px solid rgba(255,255,255,0.18)',
          boxShadow: '0 32px 76px rgba(0,0,0,0.82)',
          opacity: cardSpring,
          transform: `translateY(${interpolate(cardSpring, [0, 1], [40, 0]) + floatY}px) scale(${interpolate(
            cardSpring,
            [0, 1],
            [0.9, 1]
          )})`,
        }}
      >
        <Loop durationInFrames={88}>
          <OffthreadVideo
            src={staticFile('clips/clip_bz_unbox.mp4')}
            startFrom={0}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'contrast(1.06) saturate(1.14)',
              transform: `scale(${interpolate(frame, [0, 148], [1.04, 1.11])})`,
            }}
          />
        </Loop>
      </div>

      {/* Clean Pure White CTA + Hotline Pill */}
      <div
        style={{
          position: 'absolute',
          bottom: 310,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          direction: 'rtl',
          opacity: ctaSpring,
          transform: `translateY(${interpolate(ctaSpring, [0, 1], [36, 0])}px)`,
        }}
      >
        <div
          style={{
            fontFamily: 'Alexandria, sans-serif',
            fontWeight: 900,
            fontSize: 54,
            color: '#FFFFFF',
            marginBottom: 28,
            textShadow: '0 8px 24px rgba(0,0,0,0.75)',
          }}
        >
          جرّب مسحّب بازوكا دلوقتي
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: '22px 74px',
            borderRadius: 32,
            backgroundColor: 'rgba(255, 255, 255, 0.10)',
            border: '1.5px solid rgba(255, 255, 255, 0.26)',
            backdropFilter: 'blur(16px)',
            boxShadow: '0 20px 50px rgba(0,0,0,0.55)',
            transform: `scale(${hotlinePulse})`,
          }}
        >
          <div
            style={{
              fontFamily: 'Alexandria, sans-serif',
              fontWeight: 700,
              fontSize: 28,
              color: 'rgba(255,255,255,0.76)',
              marginBottom: 4,
            }}
          >
            الخط الساخن
          </div>
          <div
            style={{
              fontFamily: 'Alexandria, sans-serif',
              fontWeight: 900,
              fontSize: 92,
              lineHeight: 1.0,
              color: '#FFFFFF',
              letterSpacing: '6px',
              direction: 'ltr',
            }}
          >
            16455
          </div>
        </div>
      </div>

      <FlashOverlay peak={0.26} />
    </AbsoluteFill>
  );
};

export const BazookaComposition: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0C0C0E' }}>
      <FontStyles />

      {/* Energetic Cairo Egyptian Voiceover (Mohamed Refaey, 23.12s) */}
      <Audio src={staticFile('vo_bazooka_v2_hook.mp3')} volume={1} />

      {/* BEAT 1 (0.00s - 1.67s | 0..50): Sleek Full-Screen Frosted Glass Blur + Centered Typography */}
      <Sequence from={0} durationInFrames={50}>
        <RealVideoShot
          src="clips/clip_comp_bag.mp4"
          startFrom={0}
          duration={50}
          zoomFrom={1.06}
          zoomTo={1.15}
          filter="saturate(0.95) contrast(1.04) brightness(0.92)"
        />
        <AbsoluteFill
          style={{
            backdropFilter: 'blur(24px) saturate(1.15)',
            WebkitBackdropFilter: 'blur(24px) saturate(1.15)',
            backgroundColor: 'rgba(14, 14, 18, 0.36)',
            zIndex: 14,
          }}
        />
        <CleanCaption
          bigNumber="300 جنيه"
          line1="عشان تفتح العلبة"
          line1Size={64}
          bottom={790}
          duration={50}
        />
      </Sequence>

      {/* BEAT 2 (1.67s - 3.77s | 50..113): Empty Competitor Box with ONLY 2 Tiny Finger-Sized Pieces */}
      <Sequence from={50} durationInFrames={63}>
        <HandheldPhotoShot
          src="clips/comp_2tiny_pieces.jpg"
          duration={63}
          zoomFrom={1.04}
          zoomTo={1.24}
          panYFrom={16}
          panYTo={-56}
          whipIn="left"
          shakeAtFrame={34}
          filter="saturate(0.75) contrast(1.06) brightness(0.94)"
        />
        <FrostedTag label="مطعم مشهور" />
        <CleanCaption
          line1="وتلاقي حتتين"
          line2="قد صباعك"
          line1Size={74}
          line2Size={68}
          duration={63}
        />
      </Sequence>

      {/* BEAT 3 (3.77s - 5.30s | 113..159): Live 50/50 Real Video Split-Screen */}
      <Sequence from={113} durationInFrames={46}>
        <LiveSplitScreenScene />
      </Sequence>

      {/* BEAT 4 (5.30s - 7.30s | 159..219): Full-Screen Real Bazooka Box Unboxing */}
      <Sequence from={159} durationInFrames={60}>
        <RealVideoShot
          src="clips/clip_bz_unbox.mp4"
          startFrom={30}
          duration={60}
          zoomFrom={1.03}
          zoomTo={1.13}
          whipIn="up"
          flash
        />
        <TopBrandLogo />
        <CleanCaption
          line1="بوكس مسحّب بازوكا"
          line2="الفرق باين من أول فتحة"
          line1Size={72}
          line2Size={44}
          duration={60}
        />
      </Sequence>

      {/* BEAT 5A (7.30s - 8.60s | 219..258): Real Hands Lifting Thick Crispy Mosahab Over Bazooka Box */}
      <Sequence from={219} durationInFrames={39}>
        <RealVideoShot
          src="clips/clip_bz_cheddar.mp4"
          startFrom={0}
          duration={39}
          zoomFrom={1.04}
          zoomTo={1.14}
          whipIn="left"
        />
        <TopBrandLogo />
        <CleanCaption
          bigNumber="7 قطع"
          line1="فراخ مقرمشة"
          line1Size={62}
          duration={39}
        />
      </Sequence>

      {/* BEAT 5B (8.60s - 9.73s | 258..292): Real Bazooka THE BEST TASTE Box with Crispy Mosahab & Fries */}
      <Sequence from={258} durationInFrames={34}>
        <RealVideoShot
          src="clips/clip_bz_ms_boxfries.mp4"
          startFrom={8}
          duration={34}
          zoomFrom={1.05}
          zoomTo={1.16}
          flash
        />
        <CleanCaption line1="مقرمشة وكبيرة" line1Size={78} duration={34} />
      </Sequence>

      {/* BEAT 6 (9.73s - 11.17s | 292..335): Real Golden Hot Fries Next to Official Bazooka Bag */}
      <Sequence from={292} durationInFrames={43}>
        <RealVideoShot
          src="clips/clip_bz_ms_fries.mp4"
          startFrom={8}
          duration={43}
          zoomFrom={1.04}
          zoomTo={1.15}
          whipIn="up"
        />
        <CleanCaption line1="وبطاطس سخنة" line1Size={78} duration={43} />
      </Sequence>

      {/* BEAT 7 (11.17s - 12.40s | 335..372): Real Hands Dunking Crispy Mosahab in Cheddar */}
      <Sequence from={335} durationInFrames={37}>
        <RealVideoShot
          src="clips/clip_bz_cheddar.mp4"
          startFrom={46}
          duration={37}
          zoomFrom={1.04}
          zoomTo={1.15}
          whipIn="left"
        />
        <CleanCaption line1="صوص شيدر" line1Size={82} duration={37} />
      </Sequence>

      {/* BEAT 8 (12.40s - 13.53s | 372..406): Real Hands Dunking Crispy Mosahab in BBQ */}
      <Sequence from={372} durationInFrames={34}>
        <RealVideoShot
          src="clips/clip_bz_bbq.mp4"
          startFrom={4}
          duration={34}
          zoomFrom={1.04}
          zoomTo={1.15}
          flash
        />
        <CleanCaption line1="وباربكيو" line1Size={84} duration={34} />
      </Sequence>

      {/* BEAT 9 (13.53s - 14.87s | 406..446): Macro Close-Up Mosahab Coated Deep in Cheddar Dip */}
      <Sequence from={406} durationInFrames={40}>
        <RealVideoShot
          src="clips/clip_bz_cheddar.mp4"
          startFrom={58}
          duration={40}
          zoomFrom={1.22}
          zoomTo={1.36}
          whipIn="right"
          flash
        />
        <CleanCaption line1="تغرّقها كده" line1Size={84} duration={40} />
      </Sequence>

      {/* BEAT 10 (14.87s - 16.73s | 446..502): Official Mosahab 7-Piece Meal Hero + 200 EGP */}
      <Sequence from={446} durationInFrames={56}>
        <MealOfferHeroScene />
      </Sequence>

      {/* BEAT 11A (16.73s - 17.80s | 502..534): Real Hands Breaking Crispy Golden Mosahab in Half */}
      <Sequence from={502} durationInFrames={32}>
        <RealVideoShot
          src="clips/clip_bz_ms_break.mp4"
          startFrom={6}
          duration={32}
          zoomFrom={1.05}
          zoomTo={1.16}
          whipIn="left"
        />
        <CleanCaption line1="تشبّعك بجد" line1Size={82} duration={32} />
      </Sequence>

      {/* BEAT 11B (17.80s - 18.87s | 534..566): Extreme Macro Crispy Golden Mosahab Over Box */}
      <Sequence from={534} durationInFrames={32}>
        <RealVideoShot
          src="clips/clip_bz_ms_macro.mp4"
          startFrom={10}
          duration={32}
          zoomFrom={1.05}
          zoomTo={1.16}
          flash
        />
        <CleanCaption
          line1="من أول لآخر قطمة"
          line1Size={70}
          duration={32}
        />
      </Sequence>

      {/* BEAT 12 (18.87s - 23.80s | 566..714): Official Bazooka Outro + 16455 */}
      <Sequence from={566} durationInFrames={148}>
        <BazookaOutroScene />
      </Sequence>
    </AbsoluteFill>
  );
};
