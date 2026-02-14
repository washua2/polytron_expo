import * as React from 'react';
import { SvgXml } from 'react-native-svg';

const xml = `
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
  <circle cx="11.7659" cy="10.9886" r="8.98856" stroke="#121A26" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M18.0176 17.707L21.5416 21.2219" stroke="#121A26" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

export default function StarIcon() {
    return <SvgXml xml={xml} width="100%" height="100%" />;
}
