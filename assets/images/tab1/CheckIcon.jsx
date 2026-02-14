
import { SvgXml } from 'react-native-svg';

const xml = `
<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M13.3327 4L5.99935 11.3333L2.66602 8" stroke="#0066FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

`;

export default function StarIcon() {
    return <SvgXml xml={xml} width="100%" height="100%"/>;
}
