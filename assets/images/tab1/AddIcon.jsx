



import { SvgXml } from 'react-native-svg';

const xml = `
<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g clip-path="url(#clip0_272_28423)">
        <path d="M9.99935 18.3327C14.6017 18.3327 18.3327 14.6017 18.3327 9.99935C18.3327 5.39697 14.6017 1.66602 9.99935 1.66602C5.39697 1.66602 1.66602 5.39697 1.66602 9.99935C1.66602 14.6017 5.39697 18.3327 9.99935 18.3327Z" stroke="#121A26" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M10 6.66602V13.3327" stroke="#121A26" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M6.66602 10H13.3327" stroke="#121A26" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <defs>
        <clipPath id="clip0_272_28423">
            <rect width="20" height="20" fill="white"/>
        </clipPath>
    </defs>
</svg>
`;

export default function StarIcon() {
    return <SvgXml xml={xml} width="100%" height="100%"/>;
}
