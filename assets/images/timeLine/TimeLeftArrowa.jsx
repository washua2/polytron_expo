import { SvgXml } from 'react-native-svg';

const xml = `
<svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g clip-path="url(#clip0_140_20055)">
        <path d="M5.02937 6.79241C4.50936 6.3921 4.50936 5.6079 5.02937 5.20759L9.14001 2.04322C9.79757 1.53703 10.75 2.00579 10.75 2.83563V9.16437C10.75 9.99421 9.79757 10.463 9.14001 9.95678L5.02937 6.79241Z" fill="#121A26"/>
        <line x1="0.75" y1="-0.75" x2="8.25" y2="-0.75" transform="matrix(3.88546e-08 1 1 -3.88546e-08 4 1)" stroke="#121A26" stroke-width="1.5" stroke-linecap="round"/>
    </g>
    <defs>
        <clipPath id="clip0_140_20055">
            <rect width="12" height="12" fill="white" transform="matrix(-1 0 0 1 12 0)"/>
        </clipPath>
    </defs>
</svg>
`;

export default function StarIcon() {
    return <SvgXml xml={xml} width="100%" height="100%"/>;
}
