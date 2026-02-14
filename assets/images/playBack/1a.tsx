

import { SvgXml } from 'react-native-svg';

const xml = `
<svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <foreignObject x="-8" y="-8" width="56" height="56"><div xmlns="http://www.w3.org/1999/xhtml" style="backdrop-filter:blur(4px);clip-path:url(#bgblur_0_135_19526_clip_path);height:100%;width:100%"></div></foreignObject><rect data-figma-bg-blur-radius="8" width="40" height="40" rx="20" fill="#0066FF"/>
    <path d="M14 22.5V17.5C14.8974 17.3333 16.8 17 17.2308 17C17.6615 17 19.9231 15 21 14V26L17.2308 23C17.0513 22.8333 16.4769 22.5 15.6154 22.5H14Z" stroke="white" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M25 16.5C25.5 17 26.5 18.3834 26.5 20C26.5 22 26 23 25.5 24" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    <defs>
        <clipPath id="bgblur_0_135_19526_clip_path" transform="translate(8 8)"><rect width="40" height="40" rx="20"/>
        </clipPath></defs>
</svg>
`;

export default function StarIcon() {
    return <SvgXml xml={xml} width="100%" height="100%"/>;
}
