

import { SvgXml } from 'react-native-svg';

const xml = `
<svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="32" height="32" rx="8" fill="#F3F5F8"/>
    <path d="M11.2 20.8H12.8M16 20.8H20.8M12 8H20C20.8837 8 21.6 8.71634 21.6 9.6V12.8C21.6 13.6837 20.8837 14.4 20 14.4H12C11.1163 14.4 10.4 13.6837 10.4 12.8V9.6C10.4 8.71634 11.1163 8 12 8ZM9.6 17.6H22.4C23.2837 17.6 24 18.3163 24 19.2V22.4C24 23.2837 23.2837 24 22.4 24H9.6C8.71634 24 8 23.2837 8 22.4V19.2C8 18.3163 8.71634 17.6 9.6 17.6Z" stroke="#121A26" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`;

export default function StarIcon() {
    return <SvgXml xml={xml} width="100%" height="100%"/>;
}
