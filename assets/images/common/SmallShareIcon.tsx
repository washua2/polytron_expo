

import {SvgXml} from 'react-native-svg';

const xml = `
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<foreignObject x="-8" y="-8" width="40" height="40"><div xmlns="http://www.w3.org/1999/xhtml" style="backdrop-filter:blur(4px);clip-path:url(#bgblur_0_1_43210_clip_path);height:100%;width:100%"></div></foreignObject><rect data-figma-bg-blur-radius="8" width="24" height="24" rx="12" fill="white" fill-opacity="0.3"/>
<path d="M15.209 8.36328L11.1451 8.51632C10.9006 8.51632 10.7181 8.69936 10.7181 8.94331C10.7181 9.18695 10.9006 9.36999 11.1454 9.36999L14.1421 9.24877L8.50055 14.8887C8.31752 15.0717 8.31752 15.3157 8.50055 15.4987C8.68358 15.6818 8.92752 15.6818 9.11055 15.4987L14.7512 9.85849L14.6296 12.8555C14.6296 13.0995 14.8127 13.2825 15.0563 13.2825C15.1693 13.2801 15.2775 13.2365 15.3612 13.1598C15.4375 13.0765 15.4809 12.9683 15.4833 12.8552L15.636 8.79057C15.6336 8.67751 15.5902 8.56918 15.5139 8.48571C15.4304 8.40914 15.3223 8.36561 15.209 8.36328Z" fill="white" stroke="white" stroke-width="0.3"/>
<defs>
<clipPath id="bgblur_0_1_43210_clip_path" transform="translate(8 8)"><rect width="24" height="24" rx="12"/>
</clipPath></defs>
</svg>
`;

export default function StarIcon() {
    return <SvgXml xml={xml} width="100%" height="100%"/>
}
