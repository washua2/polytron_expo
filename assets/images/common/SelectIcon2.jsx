
import {SvgXml} from 'react-native-svg';
import React from "react";

const xml = `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="18" height="18" rx="9" fill="#0065FD"/>
    <rect x="4" y="4" width="10" height="10" rx="5" fill="white"/>
</svg>
`;

export default function StarIcon() {
    return <SvgXml xml={xml} width="100%" height="100%"/>
}
