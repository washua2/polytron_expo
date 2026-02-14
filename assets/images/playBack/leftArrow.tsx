


import { SvgXml } from 'react-native-svg';

const xml = `
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="12" transform="matrix(-1 0 0 1 24 0)" fill="#F5F6F8"/>
    <path d="M13.625 7.77466L10.1477 11.252C9.737 11.6627 9.737 12.3347 10.1477 12.7453L13.625 16.2227" stroke="#94A3B8" stroke-width="1.6" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`;

export default function StarIcon() {
    return <SvgXml xml={xml} width="100%" height="100%"/>;
}
