


import { SvgXml } from 'react-native-svg';

const xml = `
<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4.08398 15.9173C0.833984 12.6673 0.833984 7.33398 4.08398 4.08398M6.50053 13.5007C4.58386 11.584 4.58386 8.41736 6.50053 6.41736M13.5005 6.50077C15.4172 8.41744 15.4172 11.5841 13.5005 13.5841M15.9173 4.08398C19.1673 7.33398 19.1673 12.584 15.9173 15.834M11.6672 10.0007C11.6672 10.9212 10.921 11.6674 10.0006 11.6674C9.0801 11.6674 8.3339 10.9212 8.3339 10.0007C8.3339 9.08026 9.0801 8.33407 10.0006 8.33407C10.921 8.33407 11.6672 9.08026 11.6672 10.0007Z" stroke="#121A26" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`;

export default function StarIcon() {
    return <SvgXml xml={xml} width="100%" height="100%"/>;
}
