import { SvgXml } from 'react-native-svg';

const xml = `
<svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_140_20060)">
<path d="M6.97063 6.79241C7.49064 6.3921 7.49064 5.6079 6.97063 5.20759L2.85999 2.04322C2.20243 1.53703 1.25 2.00579 1.25 2.83563L1.25 9.16437C1.25 9.99421 2.20243 10.463 2.85999 9.95678L6.97063 6.79241Z" fill="#A9AFBA"/>
<line x1="8.75" y1="1.75" x2="8.75" y2="9.25" stroke="#A9AFBA" stroke-width="1.5" stroke-linecap="round"/>
</g>
<defs>
<clipPath id="clip0_140_20060">
<rect width="12" height="12" fill="white"/>
</clipPath>
</defs>
</svg>


`;

export default function StarIcon() {
    return <SvgXml xml={xml} width="100%" height="100%"/>;
}
