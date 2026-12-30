import React from 'react';

interface PeekabooMascotProps {
  staggerDelay?: string;
  testId?: string;
  isHovered?: boolean;
  isFocused?: boolean;
}

/**
 * Restored original cute 28x24px peeking cat / baby-buddy mascot perched right
 * along the top-right border edge of Direct tab inputs. Performs a smooth
 * GPU-only automatic hide-and-seek cycle behind the border while its two tiny
 * hands grip over the front edge. Strictly pointer-events: none.
 */
export const BabyBuddyMascot: React.FC<PeekabooMascotProps> = ({
  staggerDelay = '0s',
  testId,
  isHovered = false,
  isFocused = false,
}) => {
  const glowActive = isHovered || isFocused;

  return (
    <div
      aria-hidden="true"
      data-testid={testId}
      data-glow={glowActive ? 'true' : 'false'}
      className="pointer-events-none absolute -top-[22px] right-3 z-0 h-[28px] w-[30px] select-none"
    >
      {/* Back/peeking head & ears layer (slides up/down behind input border) */}
      <div className="h-[24px] w-[30px] overflow-hidden">
        <div
          className="babybuddy-head-anim relative mx-auto flex h-[24px] w-[28px] flex-col items-center justify-end"
          style={{ animationDelay: staggerDelay }}
        >
          {/* Cute tiny cat / buddy ears */}
          <span
            className="absolute top-[2px] left-[2px] h-[7px] w-[7px] -rotate-12 rounded-[2px] border border-amber-200/60"
            style={{
              background: 'linear-gradient(135deg, #fff6ec 0%, #f7d9c4 100%)',
            }}
          />
          <span
            className="absolute top-[2px] right-[2px] h-[7px] w-[7px] rotate-12 rounded-[2px] border border-amber-200/60"
            style={{
              background: 'linear-gradient(135deg, #fff6ec 0%, #f7d9c4 100%)',
            }}
          />
          {/* Tiny golden halo tuft */}
          <span
            className="absolute top-0 h-[3px] w-[9px] rounded-full bg-amber-300/85"
            style={{ boxShadow: '0 0 6px rgba(251,191,36,0.75)' }}
          />

          {/* Soft pearl-peach head */}
          <div
            className="relative flex h-[18px] w-[25px] flex-col items-center justify-center rounded-t-[12px] rounded-b-[6px] border border-white/60 shadow-sm"
            style={{
              background:
                'radial-gradient(circle at 35% 28%, #fffaf5 0%, #fde6d2 58%, #f3c6a8 100%)',
            }}
          >
            {/* Blinking expressive eyes */}
            <div className="mt-[2px] flex items-center gap-[5px]">
              <span
                className={`babybuddy-eyes-anim inline-block h-[4px] w-[4px] rounded-full bg-slate-900 transition-shadow duration-200 ${
                  glowActive ? 'babybuddy-eye-glow' : ''
                }`}
                style={{ animationDelay: staggerDelay }}
              />
              <span
                className={`babybuddy-eyes-anim inline-block h-[4px] w-[4px] rounded-full bg-slate-900 transition-shadow duration-200 ${
                  glowActive ? 'babybuddy-eye-glow' : ''
                }`}
                style={{ animationDelay: staggerDelay }}
              />
            </div>

            {/* Rosy blush cheeks & tiny smile */}
            <div className="mt-[1px] flex w-full items-center justify-between px-[3px]">
              <span className="h-[2.5px] w-[4px] rounded-full bg-rose-300/85" />
              <span className="h-[1.5px] w-[3.5px] rounded-b-full border-b border-rose-500/80" />
              <span className="h-[2.5px] w-[4px] rounded-full bg-rose-300/85" />
            </div>
          </div>
        </div>
      </div>

      {/* Front gripping hands layer (sits above input border edge) */}
      <div className="pointer-events-none absolute -bottom-[1px] left-0 right-0 z-20 flex items-center justify-between px-[3px]">
        <span
          className="h-[5px] w-[7px] rounded-full border border-white/60 shadow-sm"
          style={{
            background: 'radial-gradient(circle at 35% 30%, #fffaf5, #f3c6a8)',
          }}
        />
        <span
          className="babybuddy-right-hand-anim h-[5px] w-[7px] rounded-full border border-white/60 shadow-sm"
          style={{
            background: 'radial-gradient(circle at 35% 30%, #fffaf5, #f3c6a8)',
            animationDelay: staggerDelay,
          }}
        />
      </div>
    </div>
  );
};

export { BabyBuddyMascot as PeekabooMascot };
