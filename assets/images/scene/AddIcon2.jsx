


import { SvgXml } from 'react-native-svg';

const xml = `
<svg width="68" height="68" viewBox="0 0 68 68" fill="none" xmlns="http://www.w3.org/2000/svg">
<g filter="url(#filter0_d_272_25745)">
<circle cx="34" cy="30" r="22" fill="#0065FD"/>
<path d="M41.9811 28.5922H35.4063V22.0174C35.4063 21.2379 34.7777 20.6094 33.9983 20.6094C33.2189 20.6094 32.5903 21.2379 32.5903 22.0174V28.5922H26.0154C25.236 28.5922 24.6074 29.2208 24.6074 30.0002C24.6074 30.7797 25.236 31.4082 26.0154 31.4082H32.5903V37.9831C32.5903 38.7625 33.2189 39.3911 33.9983 39.3911C34.7777 39.3911 35.4063 38.7625 35.4063 37.9831V31.4082H41.9811C42.7606 31.4082 43.3891 30.7797 43.3891 30.0002C43.3891 29.2208 42.7606 28.5922 41.9811 28.5922Z" fill="white"/>
</g>
<defs>
<filter id="filter0_d_272_25745" x="0" y="0" width="68" height="68" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="6"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.27451 0 0 0 0 0.435294 0 0 0 0 1 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_272_25745"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_272_25745" result="shape"/>
</filter>
</defs>
</svg>

`;

export default function StarIcon() {
    return <SvgXml xml={xml} width="100%" height="100%"/>;
}
