


import { SvgXml } from 'react-native-svg';

const xml = `
<svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <foreignObject x="-8" y="-8" width="56" height="56"><div xmlns="http://www.w3.org/1999/xhtml" style="backdrop-filter:blur(4px);clip-path:url(#bgblur_0_54_22371_clip_path);height:100%;width:100%"></div></foreignObject><rect data-figma-bg-blur-radius="8" width="40" height="40" rx="20" fill="white" fill-opacity="0.3"/>
    <path d="M26 21.732C27.3333 20.9622 27.3333 19.0377 26 18.2679L18.5 13.9378C17.1667 13.168 15.5 14.1303 15.5 15.6699L15.5 24.3301C15.5 25.8697 17.1667 26.832 18.5 26.0622L26 21.732Z" fill="white"/>
    <defs>
        <clipPath id="bgblur_0_54_22371_clip_path" transform="translate(8 8)"><rect width="40" height="40" rx="20"/>
        </clipPath></defs>
</svg>
`;

export default function StarIcon() {
    return <SvgXml xml={xml} width="100%" height="100%"/>;
}
