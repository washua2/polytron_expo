


import {SvgXml} from 'react-native-svg';

const xml = `
<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M12.6509 16.4245C12.6509 16.4245 14.4691 16.4245 14.4691 14.6063V5.51545C14.4691 3.69727 12.6509 3.69727 12.6509 3.69727H1.81818C1.81818 3.69727 0 3.69727 0 5.51545V14.6063C0 16.4245 1.81818 16.4245 1.81818 16.4245H12.6509ZM15.5281 7.24908V12.9054L19.9999 16.4245V3.69729L15.5281 7.24908Z" fill="#0066FF"/>
</svg>

`;

export default function StarIcon() {
    return <SvgXml xml={xml} width="100%" height="100%"/>
}
