import * as React from 'react';
import { SvgXml } from 'react-native-svg';

const xml = `
<svg width="90" height="90" viewBox="0 0 90 90" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_1_25537)">
<path d="M78.51 73.2045C83.7978 73.2045 88.0845 68.948 88.0845 63.6975C88.0845 58.4469 83.7978 54.1904 78.51 54.1904C73.2222 54.1904 68.9355 58.4469 68.9355 63.6975C68.9355 68.948 73.2222 73.2045 78.51 73.2045Z" fill="url(#paint0_linear_1_25537)"/>
<path d="M9.57447 73.2045C14.8623 73.2045 19.1489 68.948 19.1489 63.6975C19.1489 58.4469 14.8623 54.1904 9.57447 54.1904C4.28664 54.1904 0 58.4469 0 63.6975C0 68.948 4.28664 73.2045 9.57447 73.2045Z" fill="url(#paint1_linear_1_25537)"/>
<path fill-rule="evenodd" clip-rule="evenodd" d="M28.7243 21.3881C26.4954 20.6032 24.8945 18.4885 24.8945 16.0099C24.8945 12.865 27.472 10.3057 30.6392 10.3057C33.8064 10.3057 36.3839 12.865 36.3839 16.0099C36.3839 18.4885 34.783 20.6032 32.5541 21.3881V38.9788H28.7243V21.3881Z" fill="url(#paint2_linear_1_25537)"/>
<path d="M28.7243 59.8947C30.8395 59.8947 32.5541 58.1922 32.5541 56.0919C32.5541 53.9916 30.8395 52.2891 28.7243 52.2891C26.6091 52.2891 24.8945 53.9916 24.8945 56.0919C24.8945 58.1922 26.6091 59.8947 28.7243 59.8947Z" fill="url(#paint3_linear_1_25537)"/>
<path d="M51.7017 69.4014H36.3825C34.2673 69.4014 32.5527 71.1039 32.5527 73.2042C32.5527 75.3045 34.2673 77.007 36.3825 77.007H51.7017C53.8169 77.007 55.5315 75.3045 55.5315 73.2042C55.5315 71.1039 53.8169 69.4014 51.7017 69.4014Z" fill="url(#paint4_linear_1_25537)"/>
<path d="M59.361 59.8947C61.4762 59.8947 63.1908 58.1922 63.1908 56.0919C63.1908 53.9916 61.4762 52.2891 59.361 52.2891C57.2458 52.2891 55.5312 53.9916 55.5312 56.0919C55.5312 58.1922 57.2458 59.8947 59.361 59.8947Z" fill="url(#paint5_linear_1_25537)"/>
<foreignObject x="-2.42578" y="26.9785" width="92.9355" height="73.4365"><div xmlns="http://www.w3.org/1999/xhtml" style="backdrop-filter:blur(6px);clip-path:url(#bgblur_1_1_25537_clip_path);height:100%;width:100%"></div></foreignObject><g filter="url(#filter0_i_1_25537)" data-figma-bg-blur-radius="12">
<path d="M9.57422 48.4856C9.57422 43.2358 13.8617 38.9785 19.1487 38.9785H68.9359C74.2229 38.9785 78.5104 43.2358 78.5104 48.4856V78.9081C78.5104 84.1579 74.2229 88.4151 68.9359 88.4151H19.1487C13.8617 88.4151 9.57422 84.1579 9.57422 78.9081V48.4856Z" fill="url(#paint6_linear_1_25537)" fill-opacity="0.2"/>
<path d="M19.1484 39.4785H68.9355C73.9497 39.4785 78.0106 43.5151 78.0107 48.4854V78.9082C78.0107 83.8785 73.9497 87.915 68.9355 87.915H19.1484C14.1344 87.9149 10.0743 83.8784 10.0742 78.9082V48.4854C10.0743 43.6704 13.8848 39.7316 18.6816 39.4902L19.1484 39.4785Z" stroke="url(#paint7_linear_1_25537)" stroke-opacity="0.1"/>
</g>
<path d="M85.3494 4.48145H52.5227C51.0118 4.48145 49.7871 10.5622 49.7871 18.0629C49.7871 25.5637 51.0118 31.6444 52.5227 31.6444H85.3494C86.8603 31.6444 88.085 25.5637 88.085 18.0629C88.085 10.5622 86.8603 4.48145 85.3494 4.48145Z" fill="url(#paint8_linear_1_25537)"/>
<foreignObject x="35.873" y="-11.0488" width="66.127" height="63.7773"><div xmlns="http://www.w3.org/1999/xhtml" style="backdrop-filter:blur(6px);clip-path:url(#bgblur_2_1_25537_clip_path);height:100%;width:100%"></div></foreignObject><g filter="url(#filter1_i_1_25537)" data-figma-bg-blur-radius="12">
<path d="M83.2986 0.951172H54.5752C50.8737 0.951172 47.873 3.93068 47.873 7.6061V38.8272C47.873 39.5079 48.2388 40.1354 48.8343 40.4757C49.1292 40.645 49.4586 40.7286 49.7879 40.7286C50.1211 40.7286 50.4562 40.6412 50.753 40.4681L59.8813 35.1765H83.2986C87.0001 35.1765 90.0007 32.197 90.0007 28.5216V7.6061C90.0007 3.93068 87.0001 0.951172 83.2986 0.951172Z" fill="url(#paint9_linear_1_25537)" fill-opacity="0.2"/>
<path d="M54.5752 1.45117H83.2988C86.7274 1.4513 89.501 4.21057 89.501 7.60645V28.5215C89.501 31.9174 86.7274 34.6766 83.2988 34.6768H59.7471L59.6309 34.7441L50.502 40.0352L50.501 40.0361C50.2821 40.1637 50.0344 40.2285 49.7881 40.2285C49.5433 40.2285 49.2998 40.1664 49.083 40.042H49.082C48.641 39.7899 48.373 39.3268 48.373 38.8271V7.60645L48.3809 7.29004C48.5466 4.0406 51.2535 1.45117 54.5752 1.45117Z" stroke="url(#paint10_linear_1_25537)" stroke-opacity="0.1"/>
</g>
<path d="M28.7243 59.8947C30.8395 59.8947 32.5541 58.1922 32.5541 56.0919C32.5541 53.9916 30.8395 52.2891 28.7243 52.2891C26.6091 52.2891 24.8945 53.9916 24.8945 56.0919C24.8945 58.1922 26.6091 59.8947 28.7243 59.8947Z" fill="url(#paint11_linear_1_25537)"/>
<path d="M51.7017 69.4014H36.3825C34.2673 69.4014 32.5527 71.1039 32.5527 73.2042C32.5527 75.3045 34.2673 77.007 36.3825 77.007H51.7017C53.8169 77.007 55.5315 75.3045 55.5315 73.2042C55.5315 71.1039 53.8169 69.4014 51.7017 69.4014Z" fill="url(#paint12_linear_1_25537)"/>
<path d="M59.361 59.8947C61.4762 59.8947 63.1908 58.1922 63.1908 56.0919C63.1908 53.9916 61.4762 52.2891 59.361 52.2891C57.2458 52.2891 55.5312 53.9916 55.5312 56.0919C55.5312 58.1922 57.2458 59.8947 59.361 59.8947Z" fill="url(#paint13_linear_1_25537)"/>
<g filter="url(#filter2_i_1_25537)">
<path d="M68.9355 23.7676H57.4461C56.3885 23.7676 55.5312 24.6188 55.5312 25.669C55.5312 26.7191 56.3885 27.5704 57.4461 27.5704H68.9355C69.9931 27.5704 70.8504 26.7191 70.8504 25.669C70.8504 24.6188 69.9931 23.7676 68.9355 23.7676Z" fill="white" fill-opacity="0.16"/>
</g>
<g filter="url(#filter3_i_1_25537)">
<path d="M80.4249 8.55664H57.4461C56.3885 8.55664 55.5312 9.40794 55.5312 10.458C55.5312 11.5082 56.3885 12.3595 57.4461 12.3595H80.4249C81.4825 12.3595 82.3398 11.5082 82.3398 10.458C82.3398 9.40794 81.4825 8.55664 80.4249 8.55664Z" fill="white" fill-opacity="0.16"/>
</g>
<g filter="url(#filter4_i_1_25537)">
<path d="M80.4249 16.1621H57.4461C56.3885 16.1621 55.5312 17.0134 55.5312 18.0635C55.5312 19.1137 56.3885 19.9649 57.4461 19.9649H80.4249C81.4825 19.9649 82.3398 19.1137 82.3398 18.0635C82.3398 17.0134 81.4825 16.1621 80.4249 16.1621Z" fill="white" fill-opacity="0.16"/>
</g>
<circle cx="74.5" cy="40.0947" r="12" fill="url(#paint14_linear_1_25537)"/>
<path fill-rule="evenodd" clip-rule="evenodd" d="M78.9721 36.956C79.2324 37.2164 79.2324 37.6385 78.9721 37.8988L73.6387 43.2321C73.3784 43.4925 72.9563 43.4925 72.6959 43.2321L70.0292 40.5655C69.7689 40.3051 69.7689 39.883 70.0292 39.6227C70.2896 39.3623 70.7117 39.3623 70.9721 39.6227L73.1673 41.8179L78.0292 36.956C78.2896 36.6957 78.7117 36.6957 78.9721 36.956Z" fill="white" stroke="white" stroke-width="0.6" stroke-linecap="round" stroke-linejoin="round"/>
</g>
<defs>
<filter id="filter0_i_1_25537" x="-2.42578" y="26.9785" width="92.9355" height="73.4365" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="2"/>
<feGaussianBlur stdDeviation="4"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.4 0"/>
<feBlend mode="normal" in2="shape" result="effect1_innerShadow_1_25537"/>
</filter>
<clipPath id="bgblur_1_1_25537_clip_path" transform="translate(2.42578 -26.9785)"><path d="M9.57422 48.4856C9.57422 43.2358 13.8617 38.9785 19.1487 38.9785H68.9359C74.2229 38.9785 78.5104 43.2358 78.5104 48.4856V78.9081C78.5104 84.1579 74.2229 88.4151 68.9359 88.4151H19.1487C13.8617 88.4151 9.57422 84.1579 9.57422 78.9081V48.4856Z"/>
</clipPath><filter id="filter1_i_1_25537" x="35.873" y="-11.0488" width="66.127" height="63.7773" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="2"/>
<feGaussianBlur stdDeviation="4"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.4 0"/>
<feBlend mode="normal" in2="shape" result="effect1_innerShadow_1_25537"/>
</filter>
<clipPath id="bgblur_2_1_25537_clip_path" transform="translate(-35.873 11.0488)"><path d="M83.2986 0.951172H54.5752C50.8737 0.951172 47.873 3.93068 47.873 7.6061V38.8272C47.873 39.5079 48.2388 40.1354 48.8343 40.4757C49.1292 40.645 49.4586 40.7286 49.7879 40.7286C50.1211 40.7286 50.4562 40.6412 50.753 40.4681L59.8813 35.1765H83.2986C87.0001 35.1765 90.0007 32.197 90.0007 28.5216V7.6061C90.0007 3.93068 87.0001 0.951172 83.2986 0.951172Z"/>
</clipPath><filter id="filter2_i_1_25537" x="55.5312" y="23.7676" width="15.3184" height="5.80273" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="2"/>
<feGaussianBlur stdDeviation="1"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.4 0"/>
<feBlend mode="normal" in2="shape" result="effect1_innerShadow_1_25537"/>
</filter>
<filter id="filter3_i_1_25537" x="55.5312" y="8.55664" width="26.8086" height="5.80273" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="2"/>
<feGaussianBlur stdDeviation="1"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.4 0"/>
<feBlend mode="normal" in2="shape" result="effect1_innerShadow_1_25537"/>
</filter>
<filter id="filter4_i_1_25537" x="55.5312" y="16.1621" width="26.8086" height="5.80273" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="2"/>
<feGaussianBlur stdDeviation="1"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.4 0"/>
<feBlend mode="normal" in2="shape" result="effect1_innerShadow_1_25537"/>
</filter>
<linearGradient id="paint0_linear_1_25537" x1="68.9355" y1="54.1904" x2="91.473" y2="59.9537" gradientUnits="userSpaceOnUse">
<stop stop-color="#75A5FF"/>
<stop offset="0.703125" stop-color="#2365FF"/>
</linearGradient>
<linearGradient id="paint1_linear_1_25537" x1="0" y1="54.1904" x2="22.5374" y2="59.9537" gradientUnits="userSpaceOnUse">
<stop stop-color="#75A5FF"/>
<stop offset="0.703125" stop-color="#2365FF"/>
</linearGradient>
<linearGradient id="paint2_linear_1_25537" x1="24.8945" y1="10.3057" x2="39.1536" y2="11.7565" gradientUnits="userSpaceOnUse">
<stop stop-color="#75A5FF"/>
<stop offset="0.703125" stop-color="#2365FF"/>
</linearGradient>
<linearGradient id="paint3_linear_1_25537" x1="24.8945" y1="52.2891" x2="33.9095" y2="54.5944" gradientUnits="userSpaceOnUse">
<stop stop-color="#75A5FF"/>
<stop offset="0.703125" stop-color="#2365FF"/>
</linearGradient>
<linearGradient id="paint4_linear_1_25537" x1="32.5527" y1="69.4014" x2="50.6911" y2="83.3164" gradientUnits="userSpaceOnUse">
<stop stop-color="#75A5FF"/>
<stop offset="0.703125" stop-color="#2365FF"/>
</linearGradient>
<linearGradient id="paint5_linear_1_25537" x1="55.5313" y1="52.2891" x2="64.5462" y2="54.5944" gradientUnits="userSpaceOnUse">
<stop stop-color="#75A5FF"/>
<stop offset="0.703125" stop-color="#2365FF"/>
</linearGradient>
<linearGradient id="paint6_linear_1_25537" x1="9.57422" y1="38.9785" x2="86.385" y2="66.1751" gradientUnits="userSpaceOnUse">
<stop stop-color="#83E9FF"/>
<stop offset="0.453125" stop-color="#85A0FF"/>
</linearGradient>
<linearGradient id="paint7_linear_1_25537" x1="11.7285" y1="41.2256" x2="78.5104" y2="41.2256" gradientUnits="userSpaceOnUse">
<stop stop-color="#3CDEB6"/>
<stop offset="0.65625" stop-color="#364AFF"/>
</linearGradient>
<linearGradient id="paint8_linear_1_25537" x1="49.7871" y1="4.48145" x2="92.3538" y2="19.7206" gradientUnits="userSpaceOnUse">
<stop stop-color="#75A5FF"/>
<stop offset="0.703125" stop-color="#2365FF"/>
</linearGradient>
<linearGradient id="paint9_linear_1_25537" x1="47.873" y1="0.951172" x2="97.1351" y2="14.1988" gradientUnits="userSpaceOnUse">
<stop stop-color="#83E9FF"/>
<stop offset="0.453125" stop-color="#85A0FF"/>
</linearGradient>
<linearGradient id="paint10_linear_1_25537" x1="49.1895" y1="2.75924" x2="90.0007" y2="2.75924" gradientUnits="userSpaceOnUse">
<stop stop-color="#3CDEB6"/>
<stop offset="0.65625" stop-color="#364AFF"/>
</linearGradient>
<linearGradient id="paint11_linear_1_25537" x1="24.8945" y1="52.2891" x2="33.9095" y2="54.5944" gradientUnits="userSpaceOnUse">
<stop stop-color="#75A5FF"/>
<stop offset="0.703125" stop-color="#2365FF"/>
</linearGradient>
<linearGradient id="paint12_linear_1_25537" x1="32.5527" y1="69.4014" x2="50.6911" y2="83.3164" gradientUnits="userSpaceOnUse">
<stop stop-color="#75A5FF"/>
<stop offset="0.703125" stop-color="#2365FF"/>
</linearGradient>
<linearGradient id="paint13_linear_1_25537" x1="55.5313" y1="52.2891" x2="64.5462" y2="54.5944" gradientUnits="userSpaceOnUse">
<stop stop-color="#75A5FF"/>
<stop offset="0.703125" stop-color="#2365FF"/>
</linearGradient>
<linearGradient id="paint14_linear_1_25537" x1="62.5" y1="38.8316" x2="86.5" y2="39.4631" gradientUnits="userSpaceOnUse">
<stop stop-color="#709FFF"/>
<stop offset="1" stop-color="#2365FF"/>
</linearGradient>
<clipPath id="clip0_1_25537">
<rect width="90" height="89.3662" fill="white"/>
</clipPath>
</defs>
</svg>

`;

export default function StarIcon() {
    return <SvgXml xml={xml} width="100%" height="100%" />;
}
