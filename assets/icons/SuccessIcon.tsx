
import React from 'react';
import { Svg, Path, Rect, Defs, LinearGradient, Stop, ClipPath, G, Circle } from 'react-native-svg';

const SuccessIcon = () => {
    return (
        <Svg width="109" height="108" viewBox="0 0 109 108" fill="none">
            <Circle cx="54.5" cy="54" r="54" fill="#F2F5FF" />
            <Circle cx="54.5" cy="54" r="43" fill="#DBE3FF" />
            <Circle cx="54.5" cy="54" r="32" fill="#0066FF" />
            <Path d="M50.5 54L53.0347 56.2812C53.4662 56.6696 54.1366 56.6101 54.493 56.1519L58.5 51M54.5 64C60.0228 64 64.5 59.5228 64.5 54C64.5 48.4772 60.0228 44 54.5 44C48.9772 44 44.5 48.4772 44.5 54C44.5 59.5228 48.9772 64 54.5 64Z" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
        </Svg>
    );
};

export default SuccessIcon;
