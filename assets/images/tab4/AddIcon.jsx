



import { SvgXml } from 'react-native-svg';

const xml = `
<svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="16" r="15.3" fill="white"/>
    <circle cx="16" cy="16" r="15.3" stroke="#C6D0DD" stroke-width="1.4"/>
    <circle cx="16" cy="16" r="15.3" stroke="white" stroke-opacity="0.2" stroke-width="1.4"/>
    <path d="M21.0794 15.1034H16.8954V10.9194C16.8954 10.4234 16.4954 10.0234 15.9994 10.0234C15.5034 10.0234 15.1034 10.4234 15.1034 10.9194V15.1034H10.9194C10.4234 15.1034 10.0234 15.5034 10.0234 15.9994C10.0234 16.4954 10.4234 16.8954 10.9194 16.8954H15.1034V21.0794C15.1034 21.5754 15.5034 21.9754 15.9994 21.9754C16.4954 21.9754 16.8954 21.5754 16.8954 21.0794V16.8954H21.0794C21.5754 16.8954 21.9754 16.4954 21.9754 15.9994C21.9754 15.5034 21.5754 15.1034 21.0794 15.1034Z" fill="#C6D0DD"/>
</svg>
`;

export default function StarIcon() {
    return <SvgXml xml={xml} width="100%" height="100%"/>;
}
