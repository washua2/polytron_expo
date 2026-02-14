import {SvgXml} from 'react-native-svg';

const xml = `
<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="10" cy="10" r="10" fill="#0A0A14"/>
    <circle cx="10" cy="5" r="1" fill="white" stroke="white" stroke-width="0.3"/>
    <circle cx="10" cy="15" r="1" fill="white" stroke="white" stroke-width="0.3"/>
    <circle cx="5" cy="10" r="1" fill="white" stroke="white" stroke-width="0.3"/>
    <circle cx="15" cy="10" r="1" fill="white" stroke="white" stroke-width="0.3"/>
</svg>
`;

export default function StarIcon() {
    return <SvgXml xml={xml} width="100%" height="100%"/>
}
