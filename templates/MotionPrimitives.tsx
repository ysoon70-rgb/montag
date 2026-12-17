import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from 'remotion';
import { noise2D } from '@remotion/noise';

/**
 * ============================================================================
 * ARABIC VIDEO STUDIO PRO — MOTION CHOREOGRAPHY PRIMITIVES (30fps)
 * ============================================================================
 * Codifies every studio motion rule directly into reusable Remotion components:
 * 1. ZERO linear easing -> After Effects F9 Graph Editor Bezier curves.
 * 2. Timing -> Enter 10–15f, Exit 6–10f (faster unified exit, all together).
 * 3. Stagger order -> Background (0f) -> Title (+3f) -> Icon (+6f) -> Subtext (+9f).
 * 4. Icon physics -> Scale overshoot 0% -> 110% -> 100% (weighty settle).
 * 5. Text physics -> Slide up + fade with ThmanyahSans / ThmanyahSerifDisplay.
 * 6. Living Camera -> Constant 100% -> 105% slow drift so no frame is dead.
 * 7. Fixed RTL Direction -> Right-to-Left natural Arabic flow (NO page-flip or curtain wipes!).
 * 8. Match-Cut Bridge -> Icon scales seamlessly into next scene backdrop (direct rhythmic cuts only).
 * 9. Unified Icons -> Hugeicons (@iconify-json/hugeicons + @iconify/react — refined geometric strokes).
 */

/** Smooth After Effects F9 ease-out curve (fast launch, silky long settle) */
export const EASE_ENTER = Easing.bezier(0.22, 1, 0.36, 1);

/** Snappy faster exit curve (6–10 frames, all elements leave together) */
export const EASE_EXIT = Easing.bezier(0.55, 0, 1, 0.45);

/** Smooth ease-in-out for match-cut bridges & camera transitions */
export const EASE_BRIDGE = Easing.bezier(0.65, 0, 0.35, 1);

/** Helper: compute unified scene exit multiplier (1 -> 0 over final `exitFrames`) */
export function useUnifiedExit(
  sceneDuration: number,
  exitFrames = 8
): { exitProgress: number; exitOpacity: number; exitShiftX: number } {
  const frame = useCurrentFrame();
  const start = Math.max(0, sceneDuration - exitFrames);
  const exitProgress = interpolate(frame, [start, sceneDuration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_EXIT,
  });
  return {
    exitProgress,
    exitOpacity: 1 - exitProgress,
    // Fixed Arabic RTL exit flows to the LEFT (-64px) so motion direction stays 100% consistent!
    exitShiftX: interpolate(exitProgress, [0, 1], [0, -64]),
  };
}

/**
 * Constant Living Camera Drift (100% -> 105% smooth zoom + tiny organic noise2D drift).
 * Wrap every scene background inside this so NO frame ever feels static.
 */
export const CameraDrift: React.FC<{
  duration: number;
  zoomFrom?: number;
  zoomTo?: number;
  seed?: string;
  children: React.ReactNode;
}> = ({
  duration,
  zoomFrom = 1.0,
  zoomTo = 1.05,
  seed = 'cam',
  children,
}) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, duration], [zoomFrom, zoomTo], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const dx = noise2D(`${seed}-x`, frame * 0.012, 0) * 6;
  const dy = noise2D(`${seed}-y`, 0, frame * 0.012) * 5;

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <div
        style={{
          width: '100%',
          height: '100%',
          transform: `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`,
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};

/**
 * Icon Overshoot Entrance: 0% -> 110% -> 100% over `enterFrames` (default 12f),
 * staggered by `delay`, with fast synced unified exit (`exitFrames` = 8f).
 * Use exclusively with Hugeicons (@iconify-json/hugeicons) for 100% consistent stroke geometry.
 */
export const IconOvershoot: React.FC<{
  delay?: number;
  enterFrames?: number;
  sceneDuration: number;
  exitFrames?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({
  delay = 6,
  enterFrames = 12,
  sceneDuration,
  exitFrames = 8,
  children,
  style,
}) => {
  const frame = useCurrentFrame();
  const local = frame - delay;
  const { exitOpacity, exitShiftX } = useUnifiedExit(sceneDuration, exitFrames);

  // Two-phase overshoot curve: 0 -> 1.10 (first 70%), then 1.10 -> 1.00 (final 30%)
  const peakFrame = Math.round(enterFrames * 0.68);
  let scale = 0;
  if (local <= 0) {
    scale = 0;
  } else if (local <= peakFrame) {
    scale = interpolate(local, [0, peakFrame], [0, 1.1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: EASE_ENTER,
    });
  } else {
    scale = interpolate(local, [peakFrame, enterFrames], [1.1, 1.0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.quad),
    });
  }

  const enterOpacity = interpolate(local, [0, 4], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Subtle motion blur on fast launch frames (first 4 frames of overshoot)
  const motionBlur =
    local > 0 && local < 5 ? interpolate(local, [0, 5], [4, 0]) : 0;

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: enterOpacity * exitOpacity,
        transform: `translate3d(${exitShiftX}px, 0, 0) scale(${scale})`,
        filter: motionBlur > 0.2 ? `blur(${motionBlur.toFixed(1)}px)` : 'none',
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/**
 * Arabic Text Rise (Slide Up + Fade + Subtle Overshoot Settle) using Thmanyah Font Family.
 * Default enter: 12f | Default exit: 8f (faster, unified with all scene elements).
 * Optional RTL right-to-left slide direction (`fromRight`) for scene-level continuity.
 */
export const ArabicTextRise: React.FC<{
  text: string;
  delay?: number;
  enterFrames?: number;
  sceneDuration: number;
  exitFrames?: number;
  fontFamily?: 'ThmanyahSans' | 'ThmanyahSerifDisplay' | 'ThmanyahSerifText';
  fontWeight?: 300 | 400 | 500 | 700 | 900;
  fontSize?: number;
  color?: string;
  fromRight?: boolean;
  style?: React.CSSProperties;
}> = ({
  text,
  delay = 3,
  enterFrames = 12,
  sceneDuration,
  exitFrames = 8,
  fontFamily = 'ThmanyahSans',
  fontWeight = 900,
  fontSize = 68,
  color = '#FFFFFF',
  fromRight = false,
  style,
}) => {
  const frame = useCurrentFrame();
  const local = frame - delay;
  const { exitOpacity, exitShiftX } = useUnifiedExit(sceneDuration, exitFrames);

  const progress = interpolate(local, [0, enterFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_ENTER,
  });

  // Subtle upward rise with gentle weight settle (overshoot -4px -> 0px)
  const yRise = interpolate(progress, [0, 0.78, 1], [38, -3, 0]);
  const xEnter = fromRight ? interpolate(progress, [0, 1], [54, 0]) : 0;
  const blurPx =
    local >= 0 && local < 6 ? interpolate(local, [0, 6], [6, 0]) : 0;

  return (
    <div
      style={{
        fontFamily: `${fontFamily}, sans-serif`,
        fontWeight,
        fontSize,
        lineHeight: 1.25,
        color,
        direction: 'rtl',
        textAlign: 'center',
        opacity: progress * exitOpacity,
        transform: `translate3d(${xEnter + exitShiftX}px, ${yRise}px, 0)`,
        filter: blurPx > 0.2 ? `blur(${blurPx.toFixed(1)}px)` : 'none',
        textShadow:
          '0 10px 30px rgba(0,0,0,0.65), 0 2px 10px rgba(0,0,0,0.55)',
        ...style,
      }}
    >
      {text}
    </div>
  );
};

/**
 * Staggered 3-Point List (1 unified Hugeicon per point, entering sequentially
 * with identical overshoot + rise animation, ZERO boxes around items!).
 */
export const StaggeredPointRow: React.FC<{
  icon: React.ReactNode;
  label: string;
  index: number;
  baseDelay?: number;
  staggerStep?: number;
  sceneDuration: number;
  fontSize?: number;
  color?: string;
}> = ({
  icon,
  label,
  index,
  baseDelay = 8,
  staggerStep = 8,
  sceneDuration,
  fontSize = 50,
  color = '#FFFFFF',
}) => {
  const rowDelay = baseDelay + index * staggerStep;
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
        gap: 24,
        direction: 'rtl',
        width: '100%',
      }}
    >
      <IconOvershoot delay={rowDelay} sceneDuration={sceneDuration}>
        {icon}
      </IconOvershoot>
      <ArabicTextRise
        text={label}
        delay={rowDelay + 2}
        sceneDuration={sceneDuration}
        fontSize={fontSize}
        fontWeight={700}
        color={color}
        fromRight
        style={{ textAlign: 'right' }}
      />
    </div>
  );
};

/**
 * Match-Cut Bridge Element: An icon or geometric anchor scales smoothly from normal size
 * into a full-screen background element during the final frames of Scene A, seamlessly
 * carrying the viewer's eye into Scene B as ONE continuous piece (not slides!).
 */
export const MatchCutIconBridge: React.FC<{
  startFrame: number;
  bridgeDuration?: number;
  fromScale?: number;
  toScale?: number;
  children: React.ReactNode;
}> = ({
  startFrame,
  bridgeDuration = 14,
  fromScale = 1,
  toScale = 18,
  children,
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(
    frame,
    [startFrame, startFrame + bridgeDuration],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: EASE_BRIDGE,
    }
  );
  const scale = interpolate(progress, [0, 1], [fromScale, toScale]);
  const blur = interpolate(progress, [0, 0.5, 1], [0, 8, 18]);
  const opacity = interpolate(progress, [0, 0.7, 1], [1, 0.85, 0.14]);

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        transform: `scale(${scale})`,
        filter: blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : 'none',
        opacity,
      }}
    >
      {children}
    </div>
  );
};

/**
 * Subtle Seamless Cross-Fade / Match-Cut Dissolve (6 frames).
 * NOTE: Full-screen page-flip & curtain wipe transitions are PERMANENTLY BANNED
 * because they feel like a PowerPoint slideshow. Use direct rhythmic cuts,
 * MatchCutIconBridge, or this ultra-brief opacity dissolve instead.
 */
export const SeamlessSceneFade: React.FC<{
  duration: number;
  fadeInFrames?: number;
  fadeOutFrames?: number;
  children: React.ReactNode;
}> = ({ duration, fadeInFrames = 5, fadeOutFrames = 5, children }) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, fadeInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: EASE_ENTER,
  });
  const fadeOut = interpolate(
    frame,
    [Math.max(fadeInFrames, duration - fadeOutFrames), duration],
    [1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: EASE_EXIT,
    }
  );
  return (
    <AbsoluteFill style={{ opacity: fadeIn * fadeOut }}>{children}</AbsoluteFill>
  );
};
