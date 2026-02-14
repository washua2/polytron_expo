import {Dimensions, PixelRatio, StyleSheet} from 'react-native'

// 基于设计稿的基准尺寸
const designWidth = 375; // iPhone 6/7/8 宽度
const designHeight = 667; // iPhone 6/7/8 高度
const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = Dimensions.get('window');


export const scaleFont = (size: number, m: number = 1) => {
    const scale = SCREEN_WIDTH / designWidth;
    // const scale = 1;
    const newSize = size * scale * m;
    return Math.round(PixelRatio.roundToNearestPixel(newSize));
    // return newSize;
};

export const scaleFont2 = (size: number, m: number = 1) => {
    const scale = SCREEN_WIDTH / designWidth;
    const dprFactor = Math.min(PixelRatio.get() / 2, 1.5); // 限制最大放大倍数
    const newSize = size * scale * m * dprFactor;
    return Math.round(PixelRatio.roundToNearestPixel(newSize));
};


export const CommonStyles = StyleSheet.create({
    font12: {
        fontSize: scaleFont(12),
    },
    font14: {
        fontSize: scaleFont(14),
    },
    font16: {
        fontSize: scaleFont(16),
    },
    font18: {
        fontSize: scaleFont(18),
    },
    font20: {
        fontSize: scaleFont(20),
    },
    font22: {
        fontSize: scaleFont(22),
    },
    font24: {
        fontSize: scaleFont(24),
    },
    font26: {
        fontSize: scaleFont(26),
    },
    font28: {
        fontSize: scaleFont(28),
    },
    font30: {
        fontSize: scaleFont(30),
    },
    font32: {
        fontSize: scaleFont(32),
    },
    font34: {
        fontSize: scaleFont(34),
    },
    font36: {
        fontSize: scaleFont(36),
    },
    mt1: {
        marginTop: scaleFont(4),
    },
    mt2: {
        marginTop: scaleFont(8),
    },
    mt3: {
        marginTop: scaleFont(12),
    },
    mt4: {
        marginTop: scaleFont(16),
    },
    mt5: {
        marginTop: scaleFont(20),
    },
    mt6: {
        marginTop: scaleFont(24),
    },
    mt14: {
        marginTop: scaleFont(56),
    },
    mt16: {
        marginTop: scaleFont(64),
    },
    size3: {
        width: scaleFont(12),
        height: scaleFont(12),
    },
    size4: {
        width: scaleFont(16),
        height: scaleFont(16),
    },
    size5: {
        width: scaleFont(20),
        height: scaleFont(20),
    },
    size6: {
        width: scaleFont(24),
        height: scaleFont(24),
    },
    size8: {
        width: scaleFont(32),
        height: scaleFont(32),
    },
    size12: {
        width: scaleFont(48),
        height: scaleFont(48),
    },
     size16: {
        width: scaleFont(72),
        height: scaleFont(72),
    },
    size40: {
        width: scaleFont(160),
        height: scaleFont(160),
    },
});
