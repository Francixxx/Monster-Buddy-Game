import Svg, { Circle, Ellipse, Path, Rect } from 'react-native-svg';

export type IconName = 'coin' | 'fullness' | 'happiness' | 'cleanliness' | 'energy' | 'living-room'
  | 'kitchen' | 'bathroom' | 'bedroom' | 'playground' | 'star' | 'arrow' | 'back' | 'close' | 'check'
  | 'help' | 'lamp' | 'hand' | 'music' | 'music-off';

export function Icon({ name, size = 28, tint = '#5E3B8A' }: { name: IconName; size?: number; tint?: string }) {
  const musicNote = <><Path d="M12 23V8l14-4v15m-14-6 14-4" fill="none" stroke={tint} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /><Ellipse cx="8.5" cy="23.5" rx="4.5" ry="3.5" fill={tint} /><Ellipse cx="22.5" cy="19.5" rx="4.5" ry="3.5" fill={tint} /></>;
  const pictograms = {
    coin: <><Circle cx="16" cy="17" r="12" fill="#C9782F" /><Circle cx="16" cy="15" r="12" fill="#F4AD4A" stroke="#AC622F" strokeWidth="1.5" /><Circle cx="16" cy="15" r="8.6" fill="#FFDB76" stroke="#E39338" /><Path d="m16 9 1.7 3.9 4.3.5-3.2 2.9 1 4.1-3.8-2.2-3.8 2.2 1-4.1L10 13.4l4.3-.5Z" fill="#C47C36" /><Path d="M7 11a10 10 0 0 1 6-5" stroke="#FFF2B4" strokeWidth="2" strokeLinecap="round" /></>,
    fullness: <><Path d="M16 10c.3-4 2.6-5.9 5.9-5.9-.1 3.8-2.6 5.7-5.9 5.9Z" fill="#83CA9D" stroke="#488760" strokeWidth="1.3" /><Path d="M16 10c-7.9-5.2-14 2-11 10 2 5.4 5.1 8.5 9.1 6.4 1.3-.7 2.5-.7 3.8 0 4 2.1 7.1-1 9.1-6.4 3-8-3.1-15.2-11-10Z" fill="#FF897E" stroke="#BE525C" strokeWidth="1.7" /><Path d="M8 16c.5-2.4 2-3.5 4.1-3.8" fill="none" stroke="#FFD5BC" strokeWidth="2" strokeLinecap="round" /></>,
    happiness: <><Path d="M16 27S3.6 20.5 3.6 12.2c0-6.1 8.1-8.7 12.4-2.8 4.3-5.9 12.4-3.3 12.4 2.8C28.4 20.5 16 27 16 27Z" fill="#F38BB2" stroke="#AF4D80" strokeWidth="1.8" /><Path d="M8 13a3.9 3.9 0 0 1 3-3" stroke="#FFD8E8" strokeWidth="2" fill="none" strokeLinecap="round" /></>,
    cleanliness: <><Path d="M17.5 3.5c2.7 6.5 9 10.1 9 16a9.1 9.1 0 1 1-18.2 0c0-5.9 6.5-9.5 9.2-16Z" fill="#8EDDEB" stroke="#4C91B4" strokeWidth="1.6" /><Path d="M13 17c-2 3-.8 5.8 1.3 6.9" stroke="#E8FCFF" strokeWidth="2.4" strokeLinecap="round" fill="none" /><Path d="M7 5.5v7m-3.5-3.5h7M26 4v5m-2.5-2.5h5" stroke="#4C91B4" strokeWidth="1.5" strokeLinecap="round" /></>,
    energy: <Path d="m18 3-11 15h8l-2 11 12-16h-8l1-10Z" fill="#FFCD62" stroke="#AC772E" strokeWidth="1.7" strokeLinejoin="round" />,
    'living-room': <><Path d="M3 14 16 4l13 10" fill="none" stroke="#A65979" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" /><Path d="M6 13 16 5l10 8v13.6c0 .8-.8 1.4-1.6 1.4H7.6c-.8 0-1.6-.6-1.6-1.4Z" fill="#F6AEC3" stroke="#A65979" strokeWidth="1.5" /><Path d="M13 28v-7a3 3 0 0 1 6 0v7" fill="#FFF8E9" stroke="#A65979" strokeWidth="1.4" /><Circle cx="16" cy="13" r="2.2" fill="#FFF8E9" /></>,
    kitchen: <><Path d="M8 4v8m4-8v8m4-8v8m-8 0c0 4 8 4 8 0m-4 4v12M24 4c-3 2-5 7-5 12h5m0-12v24" fill="none" stroke="#A85C46" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round" /></>,
    bathroom: <><Path d="M4 15h24v3c0 5.2-4 8-8 8h-8c-4 0-8-2.8-8-8Z" fill="#9EE0EB" stroke="#518BA8" strokeWidth="1.7" /><Path d="M3 15h26M8 26l-2 2m18-2 2 2M7 14V7c0-3 5-3 5 0" fill="none" stroke="#518BA8" strokeWidth="2" strokeLinecap="round" /><Circle cx="20" cy="9" r="2.6" fill="#BFF1F4" stroke="#518BA8" /><Circle cx="25" cy="4.8" r="1.5" fill="#BFF1F4" stroke="#518BA8" /></>,
    bedroom: <><Path d="M5 5v23m22-3v3M5 25h22" stroke="#7B5B9F" strokeWidth="2.5" strokeLinecap="round" /><Rect x="6" y="11" width="9" height="10" rx="4" fill="#FFF7F1" stroke="#7B5B9F" strokeWidth="1.5" /><Path d="M13 13h9a5 5 0 0 1 5 5v7H6v-5h7Z" fill="#C8AFEF" stroke="#7B5B9F" strokeWidth="1.6" /></>,
    playground: <><Path d="M8 9h16c3.2 0 4.7 3.6 5.1 7.3.5 4.4-.1 8.2-2.5 8.2-2 0-4.2-4.4-6.5-4.4h-8.2c-2.3 0-4.5 4.4-6.5 4.4-2.4 0-3-3.8-2.5-8.2C3.3 12.6 4.8 9 8 9Z" fill="#9ED9AD" stroke="#51866C" strokeWidth="1.7" /><Path d="M10 12v6m-3-3h6" stroke="#39705C" strokeWidth="1.8" strokeLinecap="round" /><Circle cx="23" cy="13.2" r="1.4" fill="#39705C" /><Circle cx="25" cy="17" r="1.4" fill="#39705C" /></>,
    star: <Path d="m16 3 3.8 8.2 9 1.1-6.8 6 1.9 8.8-7.9-4.5-7.9 4.5 1.9-8.8-6.8-6 9-1.1Z" fill="#FFD578" stroke="#B7783F" strokeWidth="1.5" strokeLinejoin="round" />,
    arrow: <Path d="M6 16h20m-8-8 8 8-8 8" stroke={tint} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />,
    back: <Path d="M26 16H6m8-8-8 8 8 8" stroke={tint} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />,
    close: <Path d="m9 9 14 14M23 9 9 23" stroke={tint} strokeWidth="2.6" strokeLinecap="round" />,
    check: <Path d="m7 16 6 6L25 10" fill="none" stroke={tint} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />,
    help: <><Path d="M11 11a5 5 0 0 1 10 0c0 4-5 4-5 8" fill="none" stroke={tint} strokeWidth="2.6" strokeLinecap="round" /><Circle cx="16" cy="24" r="1.7" fill={tint} /></>,
    lamp: <><Path d="M16 17v10m-6 0h12" stroke="#9C6049" strokeWidth="2.4" strokeLinecap="round" /><Path d="M6 18 10 5h12l4 13Z" fill="#FFD181" stroke="#9C6049" strokeWidth="1.8" strokeLinejoin="round" /></>,
    hand: <><Path d="M11 16V7a2.5 2.5 0 0 1 5 0v7c2-2 4-1 4.5 1.2 2-1.1 4 .4 4 2.5 2-.2 3 1.2 3 3.3 0 5-3.5 8-8.8 8h-1.3c-4 0-6-2.1-8.3-5l-4-5a2.2 2.2 0 0 1 3.5-2.7l2.4 2.6" fill="#FFD6AD" stroke="#9C6049" strokeWidth="1.5" strokeLinejoin="round" /><Ellipse cx="7" cy="7" rx="1" ry="2.5" fill="#9C6049" transform="rotate(-33 7 7)" /></>,
    music: musicNote,
    'music-off': <>{musicNote}<Path d="M4 4l24 24" stroke="#FFF9EE" strokeWidth="5.3" strokeLinecap="round" /><Path d="M4 4l24 24" stroke={tint} strokeWidth="2.4" strokeLinecap="round" /></>,
  };

  return <Svg width={size} height={size} viewBox="0 0 32 32" accessible={false}>{pictograms[name]}</Svg>;
}
