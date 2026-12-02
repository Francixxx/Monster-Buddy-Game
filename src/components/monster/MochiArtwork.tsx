import Svg, { Circle, Defs, Ellipse, G, LinearGradient, Path, Stop } from 'react-native-svg';

import { mochiPalette } from '../../../assets/characters/mochiPalette';
import type { MonsterAnimation, MonsterColor } from '@/types/game';

interface Props {
  color: MonsterColor;
  animation: MonsterAnimation;
  blinking: boolean;
  size: number;
}

const body = 'M120 38C130 34 142 36 150 40c-2-7 0-16 4-19 4 10 11 17 21 21 32 10 55 39 57 78 1 10 6 14 8 22 2 7-1 12-6 15 5 7 1 13-7 16 1 13-7 22-17 26-9 6-20 10-31 11-20 3-58 4-79-1-14-2-24-6-32-12-11-7-17-15-15-24-8-4-11-10-7-17-8-5-9-13-5-20 4-8 7-13 7-22 3-37 30-67 72-76Z';

export function MochiArtwork({ color, animation, blinking, size }: Props) {
  const palette = mochiPalette[color];
  const sleeping = animation === 'sleeping';
  const cheerful = ['happy', 'dancing', 'playing', 'leveling-up', 'excited', 'bathing'].includes(animation);
  const eyesClosed = blinking || sleeping || animation === 'blinking' || animation === 'eating';
  const smilingEyes = ['happy', 'dancing', 'playing'].includes(animation);

  return (
    <Svg width={size} height={size} viewBox="15 1 248 248" accessible={false}>
      <Defs>
        <LinearGradient id="fur" x1="22%" y1="0%" x2="78%" y2="100%">
          <Stop offset="0" stopColor={palette.light} />
          <Stop offset=".58" stopColor={palette.main} />
          <Stop offset="1" stopColor={palette.shade} />
        </LinearGradient>
        <LinearGradient id="horn" x1="0%" y1="0%" x2="0%" y2="100%">
          <Stop offset="0" stopColor="#FFF3C3" />
          <Stop offset="1" stopColor="#EACA92" />
        </LinearGradient>
        <LinearGradient id="tummy" x1="0%" y1="0%" x2="0%" y2="100%">
          <Stop offset="0" stopColor={palette.light} stopOpacity=".15" />
          <Stop offset="1" stopColor={palette.light} stopOpacity=".9" />
        </LinearGradient>
        <LinearGradient id="eye" x1="0%" y1="0%" x2="0%" y2="100%">
          <Stop offset="0" stopColor="#32244F" />
          <Stop offset="1" stopColor="#63467A" />
        </LinearGradient>
      </Defs>
      <G stroke={palette.line} strokeWidth="3.1" strokeLinejoin="round" strokeLinecap="round">
        <Path d="M70 66C48 55 48 23 58 16c4-3 8 2 13 9 6 9 15 17 26 21m82 1c15-7 24-19 29-29 3-6 9-5 11 3 5 17 1 36-13 48" fill="url(#horn)" />
        <Path d="M59 35c3 7 7 12 13 16m141-16c-2 6-4 9-7 12" fill="none" stroke="#FFF2CA" />
        <Path d="M85 187c-15 2-29 17-26 28 3 13 27 16 45 12 14-4 17-16 14-25m69-13c18 3 31 16 29 27-2 13-26 16-44 11-13-4-17-13-15-24" fill={palette.shade} />
        <Path d="M72 213c1 4 4 6 8 6m8-1 4 3m93-3 4 3m8-4 3-4" stroke={palette.light} fill="none" strokeWidth="2.6" opacity=".75" />
        <Path d={body} fill="url(#fur)" />
      </G>
      <Path d="M71 83c14-19 41-31 69-29m-46 17c8-5 18-8 28-9" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity=".55" fill="none" />
      <Path d="M95 184c0-20 20-34 44-34s46 14 46 34c0 15-22 24-46 24s-44-9-44-24Z" fill="url(#tummy)" />
      <Path d="m137 181 2.8 5.4 6 .9-4.3 4.1 1 5.8-5.5-2.8-5.3 2.8 1-5.8-4.4-4.1 6-.9Z" fill="#FFF0BE" opacity=".9" />
      <G fill={palette.blush}>
        <Ellipse cx="76" cy="148" rx="15" ry="9" transform="rotate(-10 76 148)" />
        <Ellipse cx="202" cy="148" rx="15" ry="9" transform="rotate(10 202 148)" />
      </G>
      <Path d="m68 148 4-3m4 5 4-4m118 1 4 4m3-5 4 3" stroke="#FFE0E8" strokeWidth="1.6" strokeLinecap="round" fill="none" opacity=".8" />
      {eyesClosed || smilingEyes ? (
        <Path d={smilingEyes && !eyesClosed ? 'M91 127q11-19 23 0m49 0q11-19 23 0' : 'M91 122q11 13 23 0m49 0q11 13 23 0'} stroke="#413055" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      ) : (
        <G>
          <Path d={animation === 'sad' ? 'M87 99q10 1 20-7m63 0q9 8 20 7' : 'M86 101q10-8 21-5m63 0q12-3 21 5'} stroke={palette.line} strokeWidth="3" strokeLinecap="round" fill="none" opacity=".7" />
          {[101, 176].map((x) => (
            <G key={x}>
              <Ellipse cx={x} cy="122" rx="15" ry="18" fill="#FCF1FF" />
              <Ellipse cx={x + 1} cy="123" rx="12.5" ry="15.5" fill="url(#eye)" />
              <Ellipse cx={x + 3} cy="130" rx="6" ry="4" fill="#8566AA" opacity=".75" />
              <Circle cx={x - 4} cy="116" r="5" fill="#FFFFFF" />
              <Circle cx={x + 6} cy="126" r="2.5" fill="#EADCF8" />
            </G>
          ))}
        </G>
      )}
      {cheerful || animation === 'eating' ? (
        <G><Path d="M125 142q14 6 28 0-2 17-14 17t-14-17Z" fill="#523556" stroke="#523556" strokeWidth="2" strokeLinejoin="round" /><Path d="M131 155q8-7 16 0-8 6-16 0Z" fill="#F5A0B4" /></G>
      ) : sleeping || animation === 'hungry' ? (
        <Ellipse cx="139" cy="146" rx="5" ry="6" fill="#60416D" />
      ) : (
        <Path d={animation === 'sad' ? 'M130 149q9-12 18 0' : 'M128 143q5 8 11 1 7 7 11-1'} stroke="#59416B" strokeWidth="3" strokeLinecap="round" fill="none" />
      )}
      <Path d="M63 157c-10 3-14 15-11 23 3 6 15 4 22-3m140-19c10 2 14 13 11 21-4 8-15 6-22-2" fill={palette.main} stroke={palette.line} strokeWidth="2.8" strokeLinecap="round" />
      <Path d="m57 176 3 2m158-2-3 2" stroke={palette.line} strokeWidth="1.7" strokeLinecap="round" opacity=".7" />
      {animation === 'bathing' && <G fill="#ECFCFF" stroke="#87CCD9" strokeWidth="1.5"><Circle cx="209" cy="79" r="10" /><Circle cx="229" cy="65" r="6" /><Circle cx="199" cy="55" r="4.5" /></G>}
      {(animation === 'leveling-up' || animation === 'excited') && <Path d="M220 42q3 13 13 15-10 3-13 15-3-12-13-15 10-2 13-15Z" fill="#FFE8A0" stroke="#C68C58" strokeWidth="1.6" />}
    </Svg>
  );
}
