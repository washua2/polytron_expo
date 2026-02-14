


import {SvgXml} from 'react-native-svg';

const xml = `
<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12.6509 16.4235C12.6509 16.4235 14.4691 16.4235 14.4691 14.6054V5.51447C14.4691 3.69629 12.6509 3.69629 12.6509 3.69629H1.81818C1.81818 3.69629 0 3.69629 0 5.51447V14.6054C0 16.4235 1.81818 16.4235 1.81818 16.4235H12.6509ZM15.5281 7.24811V12.9045L19.9999 16.4235V3.69631L15.5281 7.24811Z" fill="#121A26"/>
</svg>
`;

export default function StarIcon() {
    return <SvgXml xml={xml} width="100%" height="100%"/>
}
