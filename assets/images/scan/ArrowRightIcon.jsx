

import { SvgXml } from 'react-native-svg';

const xml = `
<svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5.2207 2.38012L9.02404 6.18345C9.4732 6.63262 9.4732 7.36762 9.02404 7.81678L5.2207 11.6201" stroke="#CCCCCC" stroke-width="1.6" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`;

export default function StarIcon() {
    return <SvgXml xml={xml} width="100%" height="100%"/>;
}
