




import { SvgXml } from 'react-native-svg';

const xml = `
<svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="24" cy="24" r="24" fill="#F2F3F4"/>
    <path d="M14 32L24 14L34 32H14ZM16.55 30.5H23.25V18.45L16.55 30.5ZM24.75 30.5H31.45L24.75 18.45V30.5Z" fill="#64748B"/>
</svg>
`;

export default function StarIcon() {
    return <SvgXml xml={xml} width="100%" height="100%"/>;
}
