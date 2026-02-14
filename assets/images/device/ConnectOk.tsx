
import * as React from 'react';
import { SvgXml } from 'react-native-svg';

const xml = `<svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="40" cy="40" r="40" fill="#E7FFF8"/>
<g clip-path="url(#clip0_1_27940)">
<path d="M40 24C48.8726 24 56 31.1274 56 40C56 48.8726 48.8726 56 40 56C31.1274 56 24 48.8726 24 40C24 31.1274 31.1274 24 40 24ZM40 26.9088C32.8 26.9088 26.9088 32.8 26.9088 40C26.9088 47.2 32.8 53.0912 40 53.0912C47.2 53.0912 53.0912 47.2 53.0912 40C53.0912 32.8 47.2 26.9088 40 26.9088ZM48.2912 34.1088C48.8726 34.6912 48.8726 35.5635 48.2912 36.1456L38.4723 45.9635C38.1814 46.2547 37.8179 46.4 37.4541 46.4C37.0906 46.4 36.727 46.2544 36.4362 45.9635L31.7088 41.2365C31.127 40.6544 31.127 39.7818 31.7088 39.2C32.2906 38.6182 33.1632 38.6182 33.7453 39.2L37.4541 42.9088L46.2541 34.1088C46.8362 33.5274 47.7088 33.5274 48.2906 34.1088H48.2912Z" fill="#00BC81"/>
</g>
<defs>
<clipPath id="clip0_1_27940">
<rect width="32" height="32" fill="white" transform="translate(24 24)"/>
</clipPath>
</defs>
</svg>

`;

export default function StarIcon() {
    return <SvgXml xml={xml} width="100%" height="100%"/>;
}
