import React from 'react';
import {
  AbsoluteFill,
  Audio,
  OffthreadVideo,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  Easing,
} from 'remotion';
import { noise2D } from '@remotion/noise';
import { FontStyles } from './FontStyles';

/**
 * Optical Focus-Pull Cinema Editorial Typography.
 * ZERO boxes, ZERO pills, ZERO borders, ZERO quotes, ZERO red/yellow color switching.
 */
const CinemaTitle: React.FC<{
  line1: string;
  line2?: string;
  eyebrow?: string;
  duration: number;
  bottom?: number;
  line1Size?: number;
  line2Size?: number;
  line1Color?: string;
}> = ({
  line1,
  line2,
  eyebrow,
  duration,
  bottom = 355,
  line1Size = 68,
  line2Size = 46,
  line1Color = '#FFFFFF',
}) => {
  const frame = useCurrentFrame();

  const enter = interpolate(frame, [0, 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const exit = interpolate(
    frame,
    [Math.max(0, duration - 10), Math.max(1, duration - 1)],
    [1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.in(Easing.quad),
    }
  );

  const opacity = Math.min(enter, exit);
  const blurPx =
    interpolate(enter, [0, 1], [10, 0]) + interpolate(exit, [0, 1], [6, 0]);
  const translateY = interpolate(enter, [0, 1], [22, 0]);
  const scale = interpolate(enter, [0, 1], [0.97, 1]);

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
        textAlign: 'center',
        direction: 'rtl',
        opacity,
        filter: blurPx > 0.2 ? `blur(${blurPx.toFixed(2)}px)` : 'none',
        transform: `translate3d(0, ${translateY}px, 0) scale(${scale})`,
        pointerEvents: 'none',
        zIndex: 25,
      }}
    >
      {eyebrow ? (
        <div
          style={{
            fontFamily: 'Alexandria, sans-serif',
            fontWeight: 400,
            fontSize: 26,
            letterSpacing: '5px',
            color: '#F0DEC0',
            textTransform: 'uppercase',
            direction: 'ltr',
            marginBottom: 14,
            textShadow: '0 4px 18px rgba(0,0,0,0.85)',
          }}
        >
          {eyebrow}
        </div>
      ) : null}
      <div
        style={{
          fontFamily: 'Alexandria, sans-serif',
          fontWeight: 900,
          fontSize: line1Size,
          lineHeight: 1.24,
          color: line1Color,
          textShadow:
            '0 10px 36px rgba(0,0,0,0.78), 0 2px 12px rgba(0,0,0,0.68)',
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
            lineHeight: 1.32,
            color: '#F3E5CC',
            marginTop: 12,
            textShadow:
              '0 8px 28px rgba(0,0,0,0.8), 0 2px 10px rgba(0,0,0,0.7)',
          }}
        >
          {line2}
        </div>
      ) : null}
    </div>
  );
};

const CinemaVignette: React.FC<{ bottomAlpha?: number; topAlpha?: number }> = ({
  bottomAlpha = 0.72,
  topAlpha = 0.3,
}) => (
  <AbsoluteFill
    style={{
      background: `linear-gradient(180deg, rgba(8,7,6,${topAlpha}) 0%, rgba(8,7,6,0) 26%, rgba(8,7,6,0) 54%, rgba(8,7,6,${bottomAlpha}) 88%, rgba(8,7,6,0.9) 100%)`,
      pointerEvents: 'none',
      zIndex: 12,
    }}
  />
);

/** Golden Cinema Light Leak driven by @remotion/noise (noise2D) */
const CinemaAmberLeak: React.FC<{
  seed: string;
  intensity?: number;
}> = ({ seed, intensity = 0.34 }) => {
  const frame = useCurrentFrame();
  const x1 = 50 + noise2D(`${seed}-x1`, frame * 0.012, 0) * 42;
  const y1 = 28 + noise2D(`${seed}-y1`, 0, frame * 0.012) * 32;
  const x2 = 50 + noise2D(`${seed}-x2`, frame * 0.01, 2) * 46;
  const y2 = 72 + noise2D(`${seed}-y2`, 2, frame * 0.01) * 26;
  const pulse =
    intensity * (0.78 + 0.22 * noise2D(`${seed}-p`, frame * 0.02, 5));

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        mixBlendMode: 'screen',
        opacity: pulse,
        background: `radial-gradient(ellipse 68% 52% at ${x1}% ${y1}%, rgba(255, 188, 92, 0.85) 0%, rgba(235, 128, 42, 0.32) 42%, rgba(0,0,0,0) 75%), radial-gradient(ellipse 58% 46% at ${x2}% ${y2}%, rgba(255, 224, 155, 0.62) 0%, rgba(210, 110, 35, 0.18) 45%, rgba(0,0,0,0) 78%)`,
        zIndex: 15,
      }}
    />
  );
};

/** Golden 35mm Optical Film-Burn Sweep overlaid across scene transitions */
const FilmBurnSweep: React.FC<{ duration?: number; peak?: number }> = ({
  duration = 16,
  peak = 0.78,
}) => {
  const frame = useCurrentFrame();
  const mid = Math.floor(duration / 2);
  const opacity = interpolate(frame, [0, mid, duration], [0, peak, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.quad),
  });
  const xShift = interpolate(frame, [0, duration], [15, 88], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  if (opacity <= 0.005) return null;
  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        mixBlendMode: 'screen',
        opacity,
        background: `radial-gradient(ellipse 95% 110% at ${xShift}% 45%, rgba(255, 232, 175, 0.96) 0%, rgba(255, 160, 58, 0.78) 38%, rgba(190, 72, 18, 0.36) 70%, rgba(0,0,0,0) 100%)`,
        zIndex: 38,
      }}
    />
  );
};

/** Organic Cinema Clip (ONLY 1 OffthreadVideo mounted per frame -> zero RAM spikes!) */
const OrganicCinemaClip: React.FC<{
  src: string;
  duration: number;
  startFrom?: number;
  playbackRate?: number;
  zoomFrom?: number;
  zoomTo?: number;
  filter?: string;
  seed?: string;
  frosted?: boolean;
  lightLeakOpacity?: number;
  bottomVignette?: number;
  opticalBlurIn?: boolean;
}> = ({
  src,
  duration,
  startFrom = 0,
  playbackRate = 1,
  zoomFrom = 1.03,
  zoomTo = 1.11,
  filter = 'contrast(1.05) saturate(1.08)',
  seed = 'cam',
  frosted = false,
  lightLeakOpacity = 0,
  bottomVignette = 0.72,
  opticalBlurIn = true,
}) => {
  const frame = useCurrentFrame();

  const scale = interpolate(frame, [0, duration], [zoomFrom, zoomTo], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const focusPull = opticalBlurIn
    ? interpolate(frame, [0, 9], [5, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.cubic),
      })
    : 0;

  const driftX = noise2D(`${seed}-x`, frame * 0.015, 0) * 10;
  const driftY = noise2D(`${seed}-y`, 0, frame * 0.015) * 8;
  const driftRot = noise2D(`${seed}-r`, frame * 0.012, 1) * 0.45;

  const combinedFilter =
    focusPull > 0.2 ? `${filter} blur(${focusPull.toFixed(1)}px)` : filter;

  return (
    <AbsoluteFill style={{ backgroundColor: '#0A0908', overflow: 'hidden' }}>
      <div
        style={{
          width: '100%',
          height: '100%',
          transform: `translate3d(${driftX}px, ${driftY}px, 0) scale(${scale}) rotate(${driftRot}deg)`,
          filter: combinedFilter,
        }}
      >
        <OffthreadVideo
          src={staticFile(src)}
          startFrom={startFrom}
          playbackRate={playbackRate}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </div>

      {frosted ? (
        <AbsoluteFill
          style={{
            backdropFilter: 'blur(14px) saturate(1.1)',
            WebkitBackdropFilter: 'blur(14px) saturate(1.1)',
            backgroundColor: 'rgba(12, 10, 8, 0.28)',
            zIndex: 10,
          }}
        />
      ) : null}

      {lightLeakOpacity > 0 ? (
        <CinemaAmberLeak seed={seed} intensity={lightLeakOpacity} />
      ) : null}

      <CinemaVignette bottomAlpha={bottomVignette} />
    </AbsoluteFill>
  );
};

/** Official-style TABOO FRAGRANCES minimalist wordmark (ZERO boxes!) */
const TabooWordmark: React.FC<{ top?: number; scale?: number }> = ({
  top = 145,
  scale = 0.88,
}) => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const blurPx = interpolate(enter, [0, 1], [10, 0]);

  return (
    <div
      style={{
        position: 'absolute',
        top,
        left: 0,
        right: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        zIndex: 25,
        opacity: enter,
        filter: blurPx > 0.2 ? `blur(${blurPx.toFixed(2)}px)` : 'none',
        transform: `scale(${scale * interpolate(enter, [0, 1], [0.95, 1])})`,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          position: 'relative',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 10px',
        }}
      >
        <span
          style={{
            fontFamily: 'Alexandria, sans-serif',
            fontWeight: 700,
            fontSize: 96,
            letterSpacing: '16px',
            color: '#FFFFFF',
            paddingLeft: 16,
            textShadow: '0 12px 36px rgba(0,0,0,0.75)',
          }}
        >
          TABOO
        </span>
        <div
          style={{
            position: 'absolute',
            left: 2,
            right: 2,
            top: '51%',
            height: 5,
            backgroundColor: '#C81E2B',
            boxShadow: '0 0 14px rgba(200, 30, 43, 0.55)',
          }}
        />
      </div>
      <div
        style={{
          fontFamily: 'Alexandria, sans-serif',
          fontWeight: 400,
          fontSize: 26,
          letterSpacing: '14px',
          color: '#F0DEC0',
          paddingLeft: 14,
          marginTop: 8,
          textShadow: '0 6px 20px rgba(0,0,0,0.8)',
        }}
      >
        FRAGRANCES
      </div>
    </div>
  );
};

export const TabooCinemaComposition: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0A0908' }}>
      <FontStyles />

      {/* Soft, classy Cairo Egyptian Female VO (Asmaa, 22.80s) — ZERO music, ZERO whoosh SFX */}
      <Audio src={staticFile('vo_leather_female.mp3')} volume={1} />

      {/* SCENE 1 (0..82 | 0.00s - 2.73s): Pure Golden Crystal Bokeh Opener (ZERO cars!) */}
      <Sequence from={0} durationInFrames={82}>
        <OrganicCinemaClip
          src="clips/tb_ai_leather_hero.mp4"
          startFrom={68}
          playbackRate={0.65}
          duration={82}
          zoomFrom={1.26}
          zoomTo={1.38}
          frosted
          seed="s1"
          lightLeakOpacity={0.38}
          opticalBlurIn={false}
          filter="contrast(1.08) saturate(1.16) brightness(0.72)"
        />
        <Sequence from={0} durationInFrames={36}>
          <CinemaTitle
            line1="أحلى إحساس؟"
            line1Size={78}
            bottom={840}
            duration={36}
          />
        </Sequence>
        <Sequence from={37} durationInFrames={45}>
          <CinemaTitle
            line1="إنك تدخل أي مكان"
            line1Size={68}
            bottom={840}
            duration={45}
          />
        </Sequence>
      </Sequence>

      {/* SCENE 2 (82..182 | 2.73s - 6.07s): Real Sunlit Crystal Bottle in Palace Arches */}
      <Sequence from={82} durationInFrames={100}>
        <OrganicCinemaClip
          src="clips/tb_hand_arch.mp4"
          duration={100}
          playbackRate={0.58}
          zoomFrom={1.04}
          zoomTo={1.12}
          seed="s2"
          lightLeakOpacity={0.28}
        />
        <Sequence from={6} durationInFrames={58}>
          <CinemaTitle
            line1="وقبل ما تقعد"
            line2="الكل يسألك"
            line1Size={62}
            line2Size={56}
            bottom={360}
            duration={58}
          />
        </Sequence>
        <Sequence from={66} durationInFrames={34}>
          <CinemaTitle
            line1="إيه العطر ده؟"
            line1Size={78}
            bottom={360}
            duration={34}
          />
        </Sequence>
      </Sequence>

      {/* SCENE 3 (182..298 | 6.07s - 9.93s): KLING 2.5 TURBO AI-ANIMATED LEATHER BLEND HERO! */}
      <Sequence from={182} durationInFrames={116}>
        <OrganicCinemaClip
          src="clips/tb_ai_leather_hero.mp4"
          startFrom={0}
          duration={116}
          zoomFrom={1.02}
          zoomTo={1.08}
          seed="s3"
          lightLeakOpacity={0.24}
          bottomVignette={0.82}
        />
        <Sequence from={18} durationInFrames={34}>
          <CinemaTitle
            line1="السر رشتين بس"
            line1Size={70}
            bottom={310}
            duration={34}
          />
        </Sequence>
        <Sequence from={54} durationInFrames={62}>
          <CinemaTitle
            eyebrow="TABOO FRAGRANCES"
            line1="ليذر بليند"
            line2="من تابو"
            line1Size={76}
            line2Size={46}
            bottom={295}
            duration={62}
          />
        </Sequence>
      </Sequence>

      {/* SCENE 4 (298..346 | 9.93s - 11.53s): Real Crystal Bottle Placed on Marble Ledge */}
      <Sequence from={298} durationInFrames={48}>
        <OrganicCinemaClip
          src="clips/tb_marble.mp4"
          duration={48}
          playbackRate={0.92}
          zoomFrom={1.05}
          zoomTo={1.13}
          seed="s4"
        />
        <Sequence from={2} durationInFrames={44}>
          <CinemaTitle
            line1="ريحة فخمة ودافية"
            line1Size={68}
            bottom={345}
            duration={44}
          />
        </Sequence>
      </Sequence>

      {/* SCENE 5 (346..406 | 11.53s - 13.53s): Real Crystal Bottle Gleaming Against Sky */}
      <Sequence from={346} durationInFrames={60}>
        <OrganicCinemaClip
          src="clips/tb_hand_sky.mp4"
          duration={60}
          playbackRate={0.92}
          zoomFrom={1.04}
          zoomTo={1.13}
          seed="s5"
          lightLeakOpacity={0.24}
        />
        <Sequence from={2} durationInFrames={56}>
          <CinemaTitle
            line1="ثبات يكمل معاك"
            line2="طول اليوم"
            line1Size={64}
            line2Size={52}
            bottom={345}
            duration={56}
          />
        </Sequence>
      </Sequence>

      {/* SCENE 6 (406..484 | 13.53s - 16.13s): Golden Slow-Mo Crystal Shimmer */}
      <Sequence from={406} durationInFrames={78}>
        <OrganicCinemaClip
          src="clips/tb_hand_arch.mp4"
          startFrom={6}
          duration={78}
          playbackRate={0.68}
          zoomFrom={1.08}
          zoomTo={1.16}
          seed="s6"
          lightLeakOpacity={0.34}
        />
        <Sequence from={2} durationInFrames={74}>
          <CinemaTitle
            line1="وفوحان يسيب أثر"
            line2="حتى بعد ما تمشي"
            line1Size={66}
            line2Size={50}
            bottom={345}
            duration={74}
          />
        </Sequence>
      </Sequence>

      {/* SCENE 7 (484..542 | 16.13s - 18.07s): Kling AI Golden Sunlight Peak + 800 EGP Price */}
      <Sequence from={484} durationInFrames={58}>
        <OrganicCinemaClip
          src="clips/tb_ai_leather_hero.mp4"
          startFrom={84}
          duration={58}
          zoomFrom={1.03}
          zoomTo={1.1}
          seed="s7"
          lightLeakOpacity={0.26}
          bottomVignette={0.84}
        />
        <Sequence from={2} durationInFrames={54}>
          <CinemaTitle
            eyebrow="EAU DE PARFUM · 90 ML"
            line1="800 جنيه بس"
            line1Size={82}
            bottom={300}
            duration={54}
          />
        </Sequence>
      </Sequence>

      {/* SCENE 8 (542..708 | 18.07s - 23.60s): Pure Zero-Box Luxury Cinema Outro */}
      <Sequence from={542} durationInFrames={166}>
        <OrganicCinemaClip
          src="clips/tb_ai_leather_hero.mp4"
          startFrom={50}
          duration={166}
          playbackRate={0.6}
          zoomFrom={1.06}
          zoomTo={1.14}
          seed="s8"
          filter="contrast(1.1) saturate(1.1) brightness(0.46)"
          lightLeakOpacity={0.34}
          bottomVignette={0.86}
        />

        <TabooWordmark top={145} scale={0.88} />

        <Sequence from={2} durationInFrames={50}>
          <CinemaTitle
            line1="خلي حضورك"
            line2="يتكلم عنك"
            line1Size={68}
            line2Size={56}
            bottom={380}
            duration={50}
          />
        </Sequence>

        <Sequence from={54} durationInFrames={112}>
          <CinemaTitle
            line1="ليذر بليند"
            line2="taboofragrances.com"
            line1Size={70}
            line2Size={36}
            bottom={355}
            duration={112}
          />
        </Sequence>
      </Sequence>

      {/* Authentic Golden 35mm Optical Film-Burn Sweeps right across scene cuts! */}
      <Sequence from={74} durationInFrames={16}>
        <FilmBurnSweep duration={16} peak={0.65} />
      </Sequence>
      <Sequence from={173} durationInFrames={18}>
        <FilmBurnSweep duration={18} peak={0.82} />
      </Sequence>
      <Sequence from={290} durationInFrames={16}>
        <FilmBurnSweep duration={16} peak={0.62} />
      </Sequence>
      <Sequence from={398} durationInFrames={16}>
        <FilmBurnSweep duration={16} peak={0.62} />
      </Sequence>
      <Sequence from={475} durationInFrames={18}>
        <FilmBurnSweep duration={18} peak={0.8} />
      </Sequence>
      <Sequence from={534} durationInFrames={16}>
        <FilmBurnSweep duration={16} peak={0.65} />
      </Sequence>
    </AbsoluteFill>
  );
};
