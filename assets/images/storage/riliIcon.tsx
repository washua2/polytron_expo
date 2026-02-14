import { SvgXml } from 'react-native-svg';

const xml = `
<svg width="34" height="24" viewBox="0 0 34 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="34" height="24" rx="12" fill="#F9FAFB"/>
    <path d="M11.1994 8.23705C11.2718 7.45471 11.8966 6.83834 12.679 6.77091C15.8952 6.49372 18.1283 6.49291 21.3187 6.7692C22.105 6.83729 22.7306 7.45985 22.8001 8.24634C23.0809 11.4207 23.055 13.6621 22.7902 16.863C22.7244 17.6583 22.0946 18.2917 21.2998 18.3591C18.1 18.6304 15.8696 18.6298 12.7106 18.3604C11.9139 18.2924 11.2841 17.6557 11.219 16.8584C10.9604 13.6898 10.9028 11.4429 11.1994 8.23705Z" stroke="#64748B" stroke-width="1.5"/>
    <path d="M14 5.4375V8.0625" stroke="#64748B" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M20 5.4375V8.0625" stroke="#64748B" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M11.375 10.3125H22.625" stroke="#64748B" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M14 12.9375H14.0087" stroke="#64748B" stroke-width="2" stroke-linecap="round"/>
    <path d="M14 15.5625H14.0087" stroke="#64748B" stroke-width="2" stroke-linecap="round"/>
    <path d="M17.0078 12.9375H17.0166" stroke="#64748B" stroke-width="2" stroke-linecap="round"/>
    <path d="M17.0078 15.5625H17.0166" stroke="#64748B" stroke-width="2" stroke-linecap="round"/>
    <path d="M20.0156 12.9375H20.0244" stroke="#64748B" stroke-width="2" stroke-linecap="round"/>
    <path d="M20.0156 15.5625H20.0244" stroke="#64748B" stroke-width="2" stroke-linecap="round"/>
</svg>
`;

export default function StarIcon() {
    return <SvgXml xml={xml} width="100%" height="100%"/>;
}
