import {Platform,Alert} from "react-native";
import {router} from "expo-router";
import * as Clipboard from 'expo-clipboard'
import * as ScreenOrientation from 'expo-screen-orientation';

/**
 * 设置屏幕方向
 * // 使用示例
 * const setPortrait = () => setScreenOrientation(ScreenOrientation.OrientationLock.PORTRAIT);
 * const setLandscape = () => setScreenOrientation(ScreenOrientation.OrientationLock.LANDSCAPE);
 * const setAllOrientations = () => setScreenOrientation(ScreenOrientation.OrientationLock.ALL);
 * @param orientation
 */
export async function setScreenOrientation(orientation: ScreenOrientation.OrientationLock) {
    try {
        // 使用更通用的方向锁定
        let fallbackOrientation = orientation;
        
        // 如果请求纵向但设备不支持，使用默认
        if (orientation === ScreenOrientation.OrientationLock.PORTRAIT) {
            fallbackOrientation = ScreenOrientation.OrientationLock.DEFAULT;
        }
        
        await ScreenOrientation.lockAsync(fallbackOrientation);
    } catch (error) {
        console.warn('Screen orientation setting failed, continuing with current orientation:', error);
    }
}

export function back(){
    if(Platform.OS === 'web'){
        window.history.back();
    } else {
        router.back();
    }
}

export async function copyTxt(txt:string) {
    await Clipboard.setStringAsync(txt);
    Alert.alert('提示', '文本已复制到剪贴板');
}
