

import {SvgXml} from 'react-native-svg';

const xml = `
<svg width="45" height="44" viewBox="0 0 45 44" fill="none" xmlns="http://www.w3.org/2000/svg">
    <foreignObject x="-7.43359" y="-8" width="60" height="60"><div xmlns="http://www.w3.org/1999/xhtml" style="backdrop-filter:blur(4px);clip-path:url(#bgblur_0_1_42249_clip_path);height:100%;width:100%"></div></foreignObject><rect data-figma-bg-blur-radius="8" x="0.566406" width="44" height="44" rx="22" fill="#F2F3F4"/>
    <path d="M26.88 16.0459L20.7841 16.2755C20.4172 16.2755 20.1436 16.55 20.1436 16.9159C20.1436 17.2814 20.4172 17.556 20.7845 17.556L25.2795 17.3741L16.8172 25.834C16.5427 26.1086 16.5427 26.4745 16.8172 26.7491C17.0918 27.0236 17.4577 27.0236 17.7322 26.7491L26.1931 18.2887L26.0109 22.7843C26.0109 23.1502 26.2854 23.4248 26.6509 23.4248C26.8204 23.4211 26.9827 23.3557 27.1081 23.2407C27.2227 23.1157 27.2877 22.9534 27.2913 22.7838L27.5204 16.6868C27.5168 16.5172 27.4517 16.3547 27.3372 16.2295C27.2121 16.1147 27.0498 16.0494 26.88 16.0459Z" fill="#121A26" stroke="#121A26" stroke-width="0.3"/>
    <defs>
        <clipPath id="bgblur_0_1_42249_clip_path" transform="translate(7.43359 8)"><rect x="0.566406" width="44" height="44" rx="22"/>
        </clipPath></defs>
</svg>
`;

export default function StarIcon() {
    return <SvgXml xml={xml} width="100%" height="100%"/>
}
