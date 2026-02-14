




import { SvgXml } from 'react-native-svg';

const xml = `
<svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M9 9.33333C9 8.59696 9.54269 8 10.2121 8H20.4268L23.5455 11.2029V22.6667C23.5455 23.4031 23.0028 24 22.3333 24H10.2121C9.54269 24 9 23.4031 9 22.6667V9.33333Z" fill="#64748B" stroke="#64748B" stroke-width="2" stroke-linejoin="round"/>
    <path fill-rule="evenodd" clip-rule="evenodd" d="M16.2742 8L16.2709 11.282C16.2709 11.4331 16.09 11.5556 15.8668 11.5556H12.6345C12.4114 11.5556 12.2305 11.4331 12.2305 11.282V8" fill="white"/>
    <path d="M16.2742 8L16.2709 11.282C16.2709 11.4331 16.09 11.5556 15.8668 11.5556H12.6345C12.4114 11.5556 12.2305 11.4331 12.2305 11.282V8H16.2742Z" stroke="white" stroke-width="2" stroke-linejoin="round"/>
    <path d="M10.2129 8H20.4276" stroke="#64748B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M12.2305 16.8887H20.3113" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M12.2305 20.4453H16.2742" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`;

export default function StarIcon() {
    return <SvgXml xml={xml} width="100%" height="100%"/>;
}
