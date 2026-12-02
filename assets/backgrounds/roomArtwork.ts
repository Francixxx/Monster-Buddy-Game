import type { Room } from '@/types/game';

export const roomWidth = 420;
export const roomHeight = 560;

const star = 'M0-12Q2-3 12 0 2 3 0 12-2 3-12 0-2-3 0-12Z';
const cloud = 'M0 19C0 13 6 9 12 10 16-3 35-3 41 8 51 4 62 9 62 17 68 17 72 21 70 26H3C1 25 0 22 0 19Z';

const palettes = {
  'living-room': ['#FCEAD8', '#FADDDC', '#F4BFA9', '#E7A08F', '#F4CED9', '#F6DAE7'],
  kitchen: ['#FFF0D5', '#F7E6B8', '#F2C798', '#E3AF82', '#F6D79A', '#FFEBC2'],
  bathroom: ['#DDF8F4', '#CBEEF0', '#AEDFEA', '#95CDD9', '#C0E7F7', '#D8F4F7'],
  bedroom: ['#EAE0FD', '#D7CBF7', '#C5ACE0', '#B99AD4', '#D8C2F2', '#E8D8FA'],
  playground: ['#DDF5FF', '#E2F8E6', '#BBE5B3', '#A3D59F', '#C9EAB1', '#E5F6C2'],
};

const windowArt = `
  <path d="M22 234v-91a72 72 0 0 1 144 0v91Z" fill="#B87084" opacity=".16" transform="translate(5 7)"/>
  <path d="M24 224v-81a70 70 0 0 1 140 0v81Z" fill="#FFF7E8" stroke="#C68B91" stroke-width="2"/>
  <path d="M35 219v-77a59 59 0 0 1 118 0v77Z" fill="url(#sky)" stroke="#D59C9A" stroke-width="2"/>
  <path d="M35 180q33-33 64 0 31-16 54 2v37H35Z" fill="#B5DFC6"/>
  <path d="M35 199q31-19 59 0 33-23 59-1v21H35Z" fill="#94CBAF"/>
  <path d="${cloud}" fill="#FFF9EE" transform="translate(47 127) scale(.72)"/>
  <circle cx="121" cy="122" r="13" fill="#FFE6A5"/>
  <path d="M94 83v137m-59-61h117" fill="none" stroke="#FFF4E0" stroke-width="7"/>
  <path d="M22 225h143" stroke="#E4A486" stroke-linecap="round" stroke-width="7"/>
  <path d="M15 222h160" stroke="#FFF4DF" stroke-linecap="round" stroke-width="6"/>
  <path d="M19 99c19 7 34 7 46-5-1 49-21 81-41 112-8-3-15-9-19-15 10-30 16-60 14-92Z" fill="#F9AEC7" stroke="#CF839F" stroke-width="1.7"/>
  <path d="M25 109c2 32-6 59-13 77m37-77c-6 29-17 56-25 66M12 185q10 7 19 5" fill="none" stroke="#FBD7E5" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M167 99c-19 7-35 7-47-5 2 49 20 81 41 112 8-3 15-9 19-15-10-30-15-60-13-92Z" fill="#F9AEC7" stroke="#CF839F" stroke-width="1.7"/>
  <path d="M160 109c-2 32 6 59 13 77m-37-77c6 29 17 56 25 66m12 10q-9 7-18 5" fill="none" stroke="#FBD7E5" stroke-width="3.5" stroke-linecap="round"/>
`;

const plant = `
  <ellipse cx="0" cy="6" rx="26" ry="5" fill="#7C4973" opacity=".14"/>
  <path d="M0-23v-33m0 23q-5-16-18-17m18 14q5-17 17-16" fill="none" stroke="#5B9675" stroke-width="2.5"/>
  <path d="M0-45c-13-8-10-22 1-29 9 10 10 22-1 29Zm-10 6c-14 2-20-7-21-15 11-2 20 4 21 15Zm17 0c1-13 10-18 22-15-2 11-10 17-22 15Z" fill="#8BC3A0" stroke="#63977D" stroke-width="1.3"/>
  <path d="M-19-24h38L13 2q-13 7-26 0Z" fill="#F3AD8A" stroke="#BF7F79" stroke-width="1.8"/>
  <rect x="-22" y="-28" width="44" height="8" rx="4" fill="#FFCAA1" stroke="#BF7F79" stroke-width="1.5"/>
  <path d="M-10-16q2 8 4 12" stroke="#FFD3AC" stroke-width="3" stroke-linecap="round"/>
`;

const furniture = {
  'living-room': `
    ${windowArt}
    <path d="M197 106q72-10 153-33" fill="none" stroke="#C99D92" stroke-width="1.7"/>
    <path d="m207 106 14 25 16-29m47-6 18 19 9-25" fill="#F2A7BC" stroke="#CB829A" stroke-width="1.3" stroke-linejoin="round"/>
    <path d="m245 100 16 22 12-24m44-10 21 17 6-24" fill="#F9D38D" stroke="#D5A064" stroke-width="1.3" stroke-linejoin="round"/>
    <path d="M272 160h116v9H272Z" fill="#C38D84" opacity=".25" transform="translate(3 5)"/>
    <rect x="270" y="157" width="125" height="10" rx="4.5" fill="#DE9A83" stroke="#BC7D78" stroke-width="1.5"/>
    <path d="M281 167v10m102-10v10" stroke="#BC7D78" stroke-width="3" stroke-linecap="round"/>
    <path d="M285 157v-31h8v31m3 0v-26h8v26m2-25 7-2 8 27h-8Z" fill="#D7B1ED" stroke="#AB86BE" stroke-width="1.3"/>
    <path d="${star}" fill="#FFDA80" stroke="#CE9B61" stroke-width="1.7" transform="translate(340 143) scale(1.12)"/>
    <path d="M362 151q0-22 13-22t13 22v6h-26Z" fill="#F8C4D3" stroke="#CF92A6" stroke-width="1.6"/>
    <path d="M369 151q0-15 6-15t6 15" fill="none" stroke="#FBE5D9" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="212" cy="337" rx="120" ry="17" fill="#975C80" opacity=".16"/>
    <path d="m115 319 18-3-4 24h-11Zm177-3 17 3-3 21h-11Z" fill="#BB7B70" stroke="#965E6C" stroke-width="2"/>
    <rect x="103" y="219" width="211" height="112" rx="32" fill="#BB9CDF" stroke="#9A76BD" stroke-width="2.3"/>
    <rect x="110" y="224" width="197" height="87" rx="26" fill="url(#sofa)" stroke="#B38CCC" stroke-width="2"/>
    <path d="M208 232v58m-87-41q1-12 15-15m143 0q15 2 16 15" fill="none" stroke="#EAD3F4" stroke-width="3" stroke-linecap="round"/>
    <path d="M114 288q90-16 187 0l6 23H108Z" fill="#DFC3F4" stroke="#AE87CD" stroke-width="2"/>
    <path d="M101 269q20-5 27 14l5 22h154l5-22q6-19 26-14 13 3 13 21v20q0 20-21 20H111q-22 0-22-20v-21q0-16 12-20Z" fill="#C59CE4" stroke="#9B73BB" stroke-width="2.3"/>
    <path d="M102 278q10-3 14 8m197-8q-10-3-14 8M129 316h164" stroke="#E7CAFA" stroke-width="3.5" stroke-linecap="round" fill="none"/>
    <rect x="128" y="248" width="43" height="43" rx="11" transform="rotate(-12 149 270)" fill="#F5B5CD" stroke="#C884AF" stroke-width="2"/>
    <path d="${star}" fill="#FFE2AF" transform="translate(150 269) scale(.8)"/>
    <rect x="258" y="251" width="38" height="38" rx="10" transform="rotate(10 277 270)" fill="#A8D8C0" stroke="#78AA9A" stroke-width="2"/>
    <path d="M270 266q7 4 13 1m-11-5v1m10-1v1" fill="none" stroke="#548972" stroke-width="1.8" stroke-linecap="round"/>
    <g transform="translate(48 344) scale(.94)">${plant}</g>
  `,
  kitchen: `
    <g transform="translate(226 -5)">${windowArt}</g>
    <path d="M0 208h420v107H0Z" fill="#FFF4D6" stroke="#E0BA93" stroke-width="2"/>
    <path d="M0 234h420M0 260h420M0 287h420m-384-79v107m36-107v107m36-107v107m36-107v107m36-107v107m36-107v107m36-107v107m36-107v107m36-107v107m36-107v107m36-107v107" stroke="#E8D0A8" fill="none" stroke-width="1.4"/>
    <rect x="20" y="125" width="129" height="216" rx="22" fill="#AEDCC4" stroke="#74A791" stroke-width="2.7"/>
    <rect x="30" y="139" width="109" height="67" rx="11" fill="#CBEDD8"/>
    <rect x="30" y="215" width="109" height="113" rx="11" fill="#C3E8D2"/>
    <path d="M37 207h96m-16-25h12m-12 42h12" stroke="#6F9D88" stroke-width="3.5" stroke-linecap="round"/>
    <path d="${star}" fill="#FFE29A" stroke="#D0A968" stroke-width="2" transform="translate(61 164)"/>
    <rect x="162" y="260" width="243" height="76" rx="11" fill="#E6A98E" stroke="#B67D76" stroke-width="2"/>
    <path d="M170 273h225v57H170Z" fill="#F7C5AA"/><path d="M246 273v55m75-55v55m-133-42h35m40 0h35m41 0h35" stroke="#D99683" stroke-width="2.5" stroke-linecap="round"/>
    <rect x="155" y="249" width="255" height="15" rx="7" fill="#FFF7DA" stroke="#D7AC87" stroke-width="2"/>
    <path d="M180 236h47q-5 17-23 17t-24-17Z" fill="#F0AAC0" stroke="#BA7F96" stroke-width="2"/>
    <circle cx="197" cy="230" r="9" fill="#EF987B"/><circle cx="212" cy="231" r="8" fill="#F6BF61"/>
    <g transform="translate(367 248) scale(.67)">${plant}</g>
  `,
  bathroom: `
    <path d="M0 119h420v196H0Z" fill="#DBF6F4"/>
    <path d="M0 119h420M0 154h420M0 189h420M0 224h420M0 259h420M0 294h420M35 119v196m35-196v196m35-196v196m35-196v196m35-196v196m35-196v196m35-196v196m35-196v196m35-196v196m35-196v196m35-196v196" stroke="#BCE4E9" stroke-width="2"/>
    <circle cx="110" cy="150" r="58" fill="#F2FDFA" stroke="#7FB9CA" stroke-width="3"/>
    <circle cx="110" cy="150" r="49" fill="url(#sky)" stroke="#A4D5DF" stroke-width="2"/>
    <path d="m79 152 34-30m-24 45 35-31" stroke="#E9FBFF" stroke-width="5" stroke-linecap="round"/>
    <path d="M319 249v-53q0-19 15-19h12q14 0 14 18" fill="none" stroke="#72A6BD" stroke-width="7" stroke-linecap="round"/>
    <path d="M358 193q19 0 22 15h-43q4-15 21-15Z" fill="#B4DCE7" stroke="#72A6BD" stroke-width="2"/>
    <path d="M71 242h276l-12 49q-10 39-57 39H139q-47 0-57-39Z" fill="#A5D6EC" stroke="#76AAC3" stroke-width="2.6"/>
    <path d="M86 257h246q-13 52-57 52H142q-45 0-56-52Z" fill="#BCE8F4"/>
    <path d="m126 327-5 12m179-12 5 12" stroke="#76AAC3" stroke-width="6" stroke-linecap="round"/>
    <rect x="63" y="231" width="291" height="22" rx="11" fill="#F8FDFF" stroke="#9ACADC" stroke-width="2"/>
    <path d="M0 249h45v74H0Z" fill="#8EBEC2"/><path d="M0 238h48v15H0Z" fill="#CAF0EA" stroke="#89C1C4" stroke-width="2"/>
    <rect x="18" y="211" width="19" height="25" rx="6" fill="#FFCDD9" stroke="#BB879E" stroke-width="1.8"/>
    <path d="M26 212v-8h9" fill="none" stroke="#BB879E" stroke-width="2.4" stroke-linecap="round"/>
  `,
  bedroom: `
    <path d="M235 235V148a73 73 0 0 1 146 0v87Z" fill="#F7EDFF" stroke="#9F83BC" stroke-width="2.6"/>
    <path d="M247 223v-75a61 61 0 0 1 122 0v75Z" fill="#7779B8"/>
    <path d="M314 99c-12 19-2 37 16 37-20 18-47-5-32-25 4-6 9-10 16-12Z" fill="#FFE3A6"/>
    <path d="${star}" fill="#FFE3A6" transform="translate(344 157) scale(.55)"/>
    <path d="${star}" fill="#F2E9FF" transform="translate(278 146) scale(.5)"/>
    <path d="M248 181h120m-59-91v133" fill="none" stroke="#EEE0F9" stroke-width="5"/>
    <path d="M231 229h153" stroke="#FBEDFF" stroke-width="9" stroke-linecap="round"/>
    <ellipse cx="200" cy="338" rx="137" ry="12" fill="#815B9F" opacity=".16"/>
    <path d="M78 315V202q0-24 24-24h44q24 0 24 24v113Z" fill="#BF98D8" stroke="#936CB6" stroke-width="2.8"/>
    <path d="M89 278V204q0-15 15-15h40q15 0 15 15v74Z" fill="#DBBCEB"/>
    <path d="M80 286q5-26 38-42h130q47 8 79 42v29H80Z" fill="#EBD9FC" stroke="#A888C3" stroke-width="2.5"/>
    <path d="M106 251q13-16 45-13l25 16q-12 12-56 13Z" fill="#FFF4F5" stroke="#C9AAD5" stroke-width="2"/>
    <path d="M178 255h65q50 7 78 32v31H146v-34q12-25 32-29Z" fill="#AC9BE1" stroke="#8775B9" stroke-width="2.5"/>
    <path d="M161 284h156m-133-20 14 55m29-60 12 60m26-55 9 55" stroke="#C4B3EE" stroke-width="3" fill="none"/>
    <path d="M82 318h241m-231 0v19m222-19v19" fill="none" stroke="#936CB6" stroke-width="7" stroke-linecap="round"/>
    <g transform="translate(366 339) scale(.77)">${plant}</g>
  `,
  playground: `
    <circle cx="336" cy="122" r="41" fill="#FFF1B6"/>
    <path d="${cloud}" fill="#FFF8E6" transform="translate(41 102) scale(1.15)"/>
    <path d="${cloud}" fill="#FFFFF1" transform="translate(174 137) scale(.73)"/>
    <path d="M0 266q86-123 209-36 84-60 211 1v105H0Z" fill="#C4E5B5"/>
    <path d="M0 287q83-47 172 0 131-52 248 1v61H0Z" fill="#A9D5A1"/>
    <path d="M29 328V202m86 126V202m-86 2h86m-72 5 7 63m47-63-7 63" stroke="#A1767D" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M26 201h92" stroke="#FFBC9A" stroke-width="10" stroke-linecap="round"/>
    <rect x="45" y="271" width="50" height="12" rx="4" fill="#F3A7B7" stroke="#BC8096" stroke-width="2"/>
    <path d="M267 318v-91m58 4v90m-62-85h68" stroke="#AB817B" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="m251 226 44-46 45 46Z" fill="#F2AD95" stroke="#C88583" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M277 238q-10 69-69 69v16q72 0 88-85Z" fill="#FFE097" stroke="#C8965E" stroke-width="2.3"/>
    <path d="M326 248h20m-20 21h20m-20 21h20m-20 21h20m1-73v88" stroke="#AB817B" stroke-width="4" fill="none" stroke-linecap="round"/>
    <g transform="translate(377 333) scale(.87)">${plant}</g>
  `,
};

export function makeRoomArtwork(room: Room, lit: boolean) {
  const [wallTop, wall, floorTop, floor, rug, rugCenter] = palettes[room];
  const indoor = room !== 'playground';
  const isLivingRoom = room === 'living-room';
  return `
    <svg xmlns="http://www.w3.org/2000/svg" width="${roomWidth}" height="${roomHeight}" viewBox="0 0 ${roomWidth} ${roomHeight}">
      <defs>
        <linearGradient id="wall" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="${wallTop}"/><stop offset="1" stop-color="${wall}"/></linearGradient>
        <linearGradient id="floor" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="${floorTop}"/><stop offset="1" stop-color="${floor}"/></linearGradient>
        <linearGradient id="sky" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#A8D6F2"/><stop offset="1" stop-color="#EAFEFA"/></linearGradient>
        <linearGradient id="sofa" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#E5C9F4"/><stop offset="1" stop-color="#CCACE8"/></linearGradient>
        <radialGradient id="glow"><stop stop-color="#FFF4B6" stop-opacity=".95"/><stop offset="1" stop-color="#FFE3A3" stop-opacity="0"/></radialGradient>
      </defs>
      <rect width="420" height="560" fill="url(#wall)"/>
      ${indoor ? '<path d="M0 71h420M0 127h420M0 183h420M0 239h420M0 295h420" stroke="#FFF9F1" stroke-width="1.3" opacity=".35"/>' : ''}
      <path d="M0 311h420v249H0Z" fill="url(#floor)"/>
      ${indoor ? `<path d="M0 307h420v12H0Z" fill="#FFF0E3" opacity=".8"/><path d="M0 322h420" stroke="#AC797C" stroke-opacity=".26" stroke-width="3"/>
      <path d="M0 349h420M0 391h420M0 451h420M0 530h420M53 323-2 371m129-48L55 402m120-79-35 128m78-128v237m49-237 44 128m10-128 76 84m-35-84 60 56" stroke="#9D717F" stroke-opacity=".16" fill="none" stroke-width="2"/>
      <path d="M12 365h24m318 2h25M19 435h30m300 46h42m-351 27h40" stroke="#FFF0E1" stroke-width="2" stroke-opacity=".42" stroke-linecap="round"/>` : '<path d="M20 367q10-5 19 0m335 9q10-5 19 0m-368 90q10-5 19 0m334 32q10-5 19 0" stroke="#79AF84" stroke-width="3" stroke-linecap="round" fill="none"/>'}
      <ellipse cx="210" cy="457" rx="169" ry="79" fill="#884F79" opacity=".13"/>
      <ellipse cx="210" cy="448" rx="175" ry="80" fill="${rug}" stroke="#A873A0" stroke-opacity=".58" stroke-width="2"/>
      <ellipse cx="210" cy="446" rx="161" ry="70" fill="${rugCenter}" stroke="#FFF6F0" stroke-width="2"/>
      <ellipse cx="210" cy="446" rx="150" ry="62" fill="none" stroke="#AD81AA" stroke-width="1.7" stroke-opacity=".43" stroke-dasharray="3 6"/>
      <path d="${star}" fill="#FFFFFA" opacity=".7" transform="translate(92 449) scale(.85)"/>
      <path d="${star}" fill="#FFFFFA" opacity=".7" transform="translate(326 449) scale(.85)"/>
      <path d="${star}" fill="#FFFFFA" opacity=".65" transform="translate(210 493) scale(.67)"/>
      ${furniture[room]}
      ${isLivingRoom ? `
        ${lit ? '<ellipse cx="372" cy="248" rx="85" ry="96" fill="url(#glow)"/>' : ''}
        <ellipse cx="376" cy="345" rx="27" ry="7" fill="#78496F" opacity=".15"/>
        <path d="M374 244v92m-3 0h23" fill="none" stroke="#A76F69" stroke-width="6" stroke-linecap="round"/>
        <path d="M359 205h33l16 48h-65Z" fill="${lit ? '#FFEAB2' : '#FFD18F'}" stroke="#C4886E" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="m366 212-7 33m14-33-3 33m14-33 5 33" stroke="#FFF3D2" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M395 254v17" stroke="#B77C71" stroke-width="1.8"/><circle cx="395" cy="273" r="3.3" fill="#D99165"/>
      ` : ''}
    </svg>`;
}
