import type { IconName } from '@/components/ui/Icon';
import type { MonsterAnimation } from '@/types/game';

export const tapMoves = ['hop', 'wiggle', 'dance'] as const;
export type MochiMove = (typeof tapMoves)[number] | 'land';

interface Move {
  duration: number;
  caption: string;
  mood: MonsterAnimation;
  icon: IconName;
  x: number[];
  y: number[];
  tilt: number[];
  stretch: number[];
}

export const beats = [0, .13, .29, .46, .64, .82, 1];

export const mochiMoves: Record<MochiMove, Move> = {
  hop: {
    duration: 600, caption: 'Boing!', mood: 'excited', icon: 'star',
    x: [0, 0, 0, 0, 0, 0, 0],
    y: [0, .02, -.15, 0, -.055, 0, 0],
    tilt: [0, -4, 6, 0, -3, 0, 0],
    stretch: [0, -.13, .11, -.11, .04, -.025, 0],
  },
  wiggle: {
    duration: 630, caption: 'Wiggle wiggle!', mood: 'happy', icon: 'happiness',
    x: [0, -.035, .06, -.052, .036, -.02, 0],
    y: [0, 0, -.018, -.013, -.01, 0, 0],
    tilt: [0, -12, 15, -13, 9, -5, 0],
    stretch: [0, -.06, .035, -.03, .02, 0, 0],
  },
  dance: {
    duration: 860, caption: 'Dance time!', mood: 'dancing', icon: 'star',
    x: [0, -.07, -.12, 0, .12, .06, 0],
    y: [0, -.12, 0, -.045, -.11, 0, 0],
    tilt: [0, -15, -8, 4, 16, 7, 0],
    stretch: [0, .08, -.12, .03, .08, -.09, 0],
  },
  land: {
    duration: 530, caption: 'Whee!', mood: 'playing', icon: 'happiness',
    x: [0, 0, 0, 0, 0, 0, 0],
    y: [0, -.022, -.03, 0, -.018, 0, 0],
    tilt: [0, 0, -3, 4, -2, 0, 0],
    stretch: [0, .035, .07, -.1, .03, 0, 0],
  },
};
