import { SvgXml } from 'react-native-svg';

const xml = `
<svg width="5" height="9" viewBox="0 0 5 9" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M1 0.99961L3.71667 3.71628C4.0375 4.03711 4.0375 4.56211 3.71667 4.88294L1 7.59961" stroke="#121A26" stroke-width="1.6" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`;

export default function StarIcon() {
    return <SvgXml xml={xml} width="100%" height="100%"/>;
}
