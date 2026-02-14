



import { SvgXml } from 'react-native-svg';

const xml = `
<svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <foreignObject x="-8" y="-8" width="56" height="56"><div xmlns="http://www.w3.org/1999/xhtml" style="backdrop-filter:blur(4px);clip-path:url(#bgblur_0_135_19521_clip_path);height:100%;width:100%"></div></foreignObject><rect data-figma-bg-blur-radius="8" width="40" height="40" rx="20" fill="white" fill-opacity="0.3"/>
    <g clip-path="url(#clip1_135_19521)">
        <path d="M17.3563 14.6348H16.6881C16.4591 14.6348 16.2734 14.912 16.2734 15.254V24.7472C16.2734 25.0891 16.4591 25.3663 16.6881 25.3663H17.3563C17.5853 25.3663 17.771 25.0891 17.771 24.7472V15.254C17.771 14.912 17.5853 14.6348 17.3563 14.6348ZM23.3112 14.6348H22.643C22.414 14.6348 22.2283 14.912 22.2283 15.254V24.7472C22.2283 25.0891 22.414 25.3663 22.643 25.3663H23.3112C23.5402 25.3663 23.7259 25.0891 23.7259 24.7472V15.254C23.7259 14.912 23.5402 14.6348 23.3112 14.6348Z" fill="white" stroke="white" stroke-width="0.4"/>
    </g>
    <defs>
        <clipPath id="bgblur_0_135_19521_clip_path" transform="translate(8 8)"><rect width="40" height="40" rx="20"/>
        </clipPath><clipPath id="clip1_135_19521">
        <rect width="10.7317" height="10.7317" fill="white" transform="translate(14.6348 14.6348)"/>
    </clipPath>
    </defs>
</svg>
`;

export default function StarIcon() {
    return <SvgXml xml={xml} width="100%" height="100%"/>;
}
