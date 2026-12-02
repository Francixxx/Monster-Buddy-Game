import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Defs, Ellipse, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

const sparkle = 'M0-13Q3-3 13 0 3 3 0 13-3 3-13 0-3-3 0-13Z';

export function StoryBackdrop() {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none" importantForAccessibility="no-hide-descendants">
      <Svg width="100%" height="100%" viewBox="0 0 420 820" preserveAspectRatio="xMidYMid slice">
        <Defs>
          <LinearGradient id="paper" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0" stopColor="#F6E5FD" /><Stop offset=".55" stopColor="#FDF0EC" /><Stop offset="1" stopColor="#FFEDD0" />
          </LinearGradient>
        </Defs>
        <Rect width="420" height="820" fill="url(#paper)" />
        <Path d="M-20 460Q80 430 156 512t284-29v350H-20Z" fill="#FBE4ED" />
        <Path d="M-20 628Q83 577 205 654t235-10v190H-20Z" fill="#FFECD4" />
        <Ellipse cx="211" cy="320" rx="168" ry="177" fill="#FFFAF2" opacity=".57" />
        <Ellipse cx="211" cy="320" rx="182" ry="191" stroke="#FFFFFF" strokeWidth="2" opacity=".67" fill="none" strokeDasharray="5 8" />
        <Path d={sparkle} fill="#F9C778" transform="translate(73 240) scale(1.06)" />
        <Path d={sparkle} fill="#D8ACF1" transform="translate(349 193) scale(1.3)" />
        <Path d={sparkle} fill="#F5AEC9" transform="translate(54 396) scale(.7)" />
        <Path d={sparkle} fill="#E6B8ED" transform="translate(365 423) scale(.74)" />
        <Circle cx="327" cy="348" r="5" fill="#FCC5D7" />
        <Circle cx="68" cy="323" r="4" fill="#DBC0F2" />
        <Circle cx="111" cy="151" r="5" fill="#FFF9EF" />
        <Circle cx="297" cy="478" r="3" fill="#FFF9EF" />
      </Svg>
    </View>
  );
}
