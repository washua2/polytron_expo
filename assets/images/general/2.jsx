


import { SvgXml } from 'react-native-svg';

const xml = `
<svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g clip-path="url(#clip0_320_21150)">
        <circle cx="24" cy="24" r="24" fill="#F2F3F4"/>
    </g>
    <mask id="mask0_320_21150" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="24" y="0" width="24" height="48">
        <rect x="24" width="24" height="48" fill="black"/>
    </mask>
    <g mask="url(#mask0_320_21150)">
        <path d="M28.4258 0.414062C28.5928 0.445062 28.7598 0.473062 28.9258 0.508062C28.7598 0.473062 28.5928 0.445062 28.4258 0.414063" fill="url(#paint0_linear_320_21150)"/>
    </g>
    <path d="M24 32.9992C21.7833 32.9992 19.8958 32.2451 18.3375 30.7367C16.7792 29.2284 16 27.3659 16 25.1492C16 24.0492 16.2125 23.0242 16.6375 22.0742C17.0625 21.1242 17.6417 20.2826 18.375 19.5492L23.2 14.7742C23.3167 14.6576 23.4458 14.5742 23.5875 14.5242C23.7292 14.4742 23.8667 14.4492 24 14.4492C24.1333 14.4492 24.2708 14.4742 24.4125 14.5242C24.5542 14.5742 24.6833 14.6576 24.8 14.7742L29.625 19.5492C30.3583 20.2826 30.9375 21.1242 31.3625 22.0742C31.7875 23.0242 32 24.0492 32 25.1492C32 27.3659 31.2208 29.2284 29.6625 30.7367C28.1042 32.2451 26.2167 32.9992 24 32.9992ZM17.575 25.9992H30.425C30.6417 24.8492 30.5167 23.7909 30.05 22.8242C29.5833 21.8576 29.1167 21.1492 28.65 20.6992L24 16.1242L19.35 20.6992C18.8833 21.1492 18.4167 21.8576 17.95 22.8242C17.4833 23.7909 17.3583 24.8492 17.575 25.9992Z" fill="#64748B"/>
    <defs>
        <linearGradient id="paint0_linear_320_21150" x1="28.4258" y1="0.414062" x2="28.4258" y2="0.508062" gradientUnits="userSpaceOnUse">
            <stop stop-color="#266ED7"/>
            <stop offset="1" stop-color="#4D8AEB"/>
        </linearGradient>
        <clipPath id="clip0_320_21150">
            <rect width="48" height="48" fill="white"/>
        </clipPath>
    </defs>
</svg>

`;

export default function StarIcon() {
    return <SvgXml xml={xml} width="100%" height="100%"/>;
}
