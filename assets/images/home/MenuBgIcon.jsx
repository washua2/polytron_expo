
import { SvgXml } from 'react-native-svg';

const xml = `
<svg width="20" height="44" viewBox="0 0 20 44" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="20" height="44" fill="url(#paint0_linear_1_42117)"/>
    <defs>
        <linearGradient id="paint0_linear_1_42117" x1="0" y1="22" x2="19.4737" y2="22" gradientUnits="userSpaceOnUse">
            <stop stop-color="white" stop-opacity="0"/>
            <stop offset="0.916651" stop-color="white"/>
        </linearGradient>
    </defs>
</svg>
`;

export default function StarIcon() {
    return <SvgXml xml={xml} width="100%" height="100%"/>;
}
