

import { SvgXml } from 'react-native-svg';

const xml = `
<svg width="240" height="240" viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M11 1H1V10.9582" stroke="white" stroke-width="2" stroke-linecap="square" stroke-linejoin="round"/>
    <path d="M11 239H1V229" stroke="white" stroke-width="2" stroke-linecap="square" stroke-linejoin="round"/>
    <path d="M229 1H239V10.9582" stroke="white" stroke-width="2" stroke-linecap="square" stroke-linejoin="round"/>
    <path d="M229 239H239V229" stroke="white" stroke-width="2" stroke-linecap="square" stroke-linejoin="round"/>
    <path fill-rule="evenodd" clip-rule="evenodd" d="M4 125.499C4 124.671 8.51643 123.999 14.0877 123.999H223.912C229.484 123.999 234 124.671 234 125.499C234 126.327 229.484 126.999 223.912 126.999H14.0877C8.51643 126.999 4 126.327 4 125.499Z" fill="url(#paint0_linear_1_4328)"/>
    <defs>
        <linearGradient id="paint0_linear_1_4328" x1="7.91489" y1="125.499" x2="234" y2="125.499" gradientUnits="userSpaceOnUse">
            <stop stop-color="#466FFF" stop-opacity="0"/>
            <stop offset="0.5" stop-color="#466FFF"/>
            <stop offset="1" stop-color="#466FFF" stop-opacity="0"/>
        </linearGradient>
    </defs>
</svg>
`;

export default function StarIcon() {
    return <SvgXml xml={xml} width="100%" height="100%"/>;
}
