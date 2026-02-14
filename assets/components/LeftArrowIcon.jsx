

import { SvgXml } from 'react-native-svg';

const xml = `
<svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g opacity="0.5">
        <rect x="0.679851" y="0.679851" width="32.6403" height="32.6403" rx="16.3201" stroke="#64748B" stroke-width="1.3597"/>
        <path d="M17.6133 20.5605L13.6133 16.5605L17.6133 12.5605" stroke="#121A26" stroke-width="1.8084" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
</svg>
`;

export default function StarIcon() {
    return <SvgXml xml={xml} width="100%" height="100%"/>;
}
