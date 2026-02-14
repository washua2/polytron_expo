


import { SvgXml } from 'react-native-svg';

const xml = `
<svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="32" height="32" rx="8" fill="#F4F6F9"/>
    <path d="M15.7333 8H9.77778C9.30628 8 8.8541 8.1873 8.5207 8.5207C8.1873 8.8541 8 9.30628 8 9.77778V24L11.5556 20.4444H22.2222C22.6937 20.4444 23.1459 20.2571 23.4793 19.9237C23.8127 19.5903 24 19.1382 24 18.6667V16.2667M24 10.6667C24 12.1394 22.8061 13.3333 21.3333 13.3333C19.8606 13.3333 18.6667 12.1394 18.6667 10.6667C18.6667 9.19391 19.8606 8 21.3333 8C22.8061 8 24 9.19391 24 10.6667Z" stroke="#121A26" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`;

export default function StarIcon() {
    return <SvgXml xml={xml} width="100%" height="100%"/>;
}
