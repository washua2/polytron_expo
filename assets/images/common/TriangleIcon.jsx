
import {SvgXml} from 'react-native-svg';

const xml = `
<svg width="9" height="6" viewBox="0 0 9 6" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M3.71679 5.01341C4.11715 5.51774 4.88285 5.51774 5.28321 5.01341L7.9757 1.62176C8.49596 0.966397 8.02925 0 7.19249 0H1.80751C0.970755 0 0.504042 0.966398 1.0243 1.62176L3.71679 5.01341Z" fill="#121A26"/>
</svg>


`;

export default function StarIcon() {
    return <SvgXml xml={xml} width="100%" height="100%"/>
}
