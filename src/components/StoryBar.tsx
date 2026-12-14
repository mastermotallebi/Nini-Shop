import { useRef } from 'react';
import {
  Baby,
  Shirt,
  Milk,
  Droplets,
  ShoppingBag,
  Moon,
  Heart,
  CarFront,
} from 'lucide-react';
import { STORIES, type StoryIconKey } from '../data/stories';
import { useStore } from '../context/StoreContext';

const STORY_ICON_MAP: Record<StoryIconKey, typeof Baby> = {
  baby: Baby,
  shirt: Shirt,
  bottle: Milk,
  bath: Droplets,
  stroller: CarFront,
  bag: ShoppingBag,
  moon: Moon,
  heart: Heart,
};

// Cycling through the 4 signature colors of the Nini Shop logo
const LOGO_RING_PALETTE = [
  {
    ring: '#d9232a', // Red (نی)
    bg: '#d9232a',
    shadow: '0 6px 18px rgba(217, 35, 42, 0.22)',
  },
  {
    ring: '#047e3d', // Emerald Green (نی)
    bg: '#047e3d',
    shadow: '0 6px 18px rgba(4, 126, 61, 0.22)',
  },
  {
    ring: '#d95f0e', // Warm Orange (ش)
    bg: '#d95f0e',
    shadow: '0 6px 18px rgba(245, 130, 32, 0.24)',
  },
  {
    ring: '#23338e', // Royal Blue (پ)
    bg: '#23338e',
    shadow: '0 6px 18px rgba(35, 51, 142, 0.22)',
  },
];

export function StoryBar() {
  const { setActiveStoryId } = useStore();
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const handleOpenStory = (storyId: string) => {
    setActiveStoryId(storyId);
  };

  return (
    <section aria-label="استوری‌های منتخب نی‌نی شاپ" className="py-4 sm:py-5">
      <div className="max-w-[1380px] mx-auto">
        <div className="overflow-x-auto no-scrollbar">
          {/* w-max + mx-auto centers the group when it fits, while keeping start/end 100% reachable when scrolling */}
          <div className="flex items-start gap-4 sm:gap-6 w-max mx-auto px-4 sm:px-6 pt-1 pb-2">
            {STORIES.map((story, idx) => {
              const IconComponent = STORY_ICON_MAP[story.icon];
              const colorToken = LOGO_RING_PALETTE[idx % LOGO_RING_PALETTE.length];
              return (
                <button
                  key={story.id}
                  ref={(el) => {
                    triggerRefs.current[story.id] = el;
                  }}
                  type="button"
                  data-story-trigger={story.id}
                  onClick={() => handleOpenStory(story.id)}
                  className="group flex flex-col items-center w-[76px] sm:w-[86px] shrink-0 focus:outline-none cursor-pointer"
                >
                  {/* Circular Story Frame with logo color ring, inner gap, soft shadow, and centered icon */}
                  <div
                    dir="ltr"
                    style={{
                      boxShadow: `${colorToken.shadow}, 0 0 0 2px var(--brand-background), 0 0 0 4px ${colorToken.ring}`,
                    }}
                    className="relative flex items-center justify-center w-[72px] h-[72px] sm:w-[82px] sm:h-[82px] rounded-full p-[3px] bg-[var(--brand-surface)] transition-transform duration-200 group-hover:scale-[1.03]"
                  >
                    <div
                      style={{ backgroundColor: colorToken.bg }}
                      className="w-full h-full rounded-full text-white flex items-center justify-center"
                    >
                      <IconComponent
                        className="w-7 h-7 sm:w-8 sm:h-8 shrink-0"
                        strokeWidth={1.65}
                        aria-hidden="true"
                      />
                    </div>

                    {story.badge && (
                      <span
                        dir="rtl"
                        style={{ backgroundColor: '#23338e' }}
                        className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-md text-white text-[10px] font-bold leading-none shadow-sm whitespace-nowrap border border-white"
                      >
                        {story.badge}
                      </span>
                    )}
                  </div>

                  <span className="mt-3 text-[11px] sm:text-xs font-medium text-[var(--brand-text)] text-center leading-tight line-clamp-1 w-full">
                    {story.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
