

import { SvgXml } from 'react-native-svg';

const xml = `
<svg width="24" height="21" viewBox="0 0 24 21" fill="none" xmlns="http://www.w3.org/2000/svg">
<g filter="url(#filter0_d_1258_18045)">
<rect x="2.75" y="2.75" width="18.5" height="14.9706" rx="2.25" stroke="white" stroke-width="1.5" shape-rendering="crispEdges"/>
</g>
<g filter="url(#filter1_d_1258_18045)">
<path d="M9.18652 7.06738H10.4268L12.2529 12.2871L14.0791 7.06738H15.3193L12.751 14.1768H11.7549L9.18652 7.06738ZM8.51758 7.06738H9.75293L9.97754 12.1553V14.1768H8.51758V7.06738ZM14.7529 7.06738H15.9932V14.1768H14.5283V12.1553L14.7529 7.06738Z" fill="white"/>
</g>
<defs>
<filter id="filter0_d_1258_18045" x="0" y="0" width="24" height="20.4707" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset/>
<feGaussianBlur stdDeviation="1"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_1258_18045"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_1258_18045" result="shape"/>
</filter>
<filter id="filter1_d_1258_18045" x="6.51758" y="5.06738" width="11.4746" height="11.1094" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset/>
<feGaussianBlur stdDeviation="1"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_1258_18045"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_1258_18045" result="shape"/>
</filter>
</defs>
</svg>
`;

export default function StarIcon() {
    return <SvgXml xml={xml} width="100%" height="100%"/>;
}
