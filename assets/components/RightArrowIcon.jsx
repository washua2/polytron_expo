

import { SvgXml } from 'react-native-svg';

const xml = `
<svg width="35" height="35" viewBox="0 0 35 35" fill="none" xmlns="http://www.w3.org/2000/svg">
<g opacity="0.5">
<rect x="-0.679851" y="0.679851" width="32.6403" height="32.6403" rx="16.3201" transform="matrix(-1 0 0 1 33.2594 0.351562)" stroke="#64748B" stroke-width="1.3597"/>
<path d="M17.0059 20.9121L21.0059 16.9121L17.0059 12.9121" stroke="#121A26" stroke-width="1.8084" stroke-linecap="round" stroke-linejoin="round"/>
</g>
</svg>

`;

export default function StarIcon() {
    return <SvgXml xml={xml} width="100%" height="100%"/>;
}
