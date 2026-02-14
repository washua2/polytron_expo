import { SvgXml } from 'react-native-svg';

const xml = `
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="12" transform="matrix(-1 0 0 1 24 0)" fill="#F5F6F8"/>
    <path d="M13.627 7.77466L10.1496 11.252C9.73895 11.6627 9.73895 12.3347 10.1496 12.7453L13.627 16.2227" stroke="#121A26" stroke-width="1.6" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`;

export default function StarIcon() {
    return <SvgXml xml={xml} width="100%" height="100%"/>;
}
