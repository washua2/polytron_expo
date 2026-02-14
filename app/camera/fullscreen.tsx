import React, {useState} from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    Platform,
} from 'react-native';
import {router} from "expo-router";
import WhiteLeftArrow from "@/assets/icons/WhiteLeftArrow";
import {scaleFont} from "@/styles/common";
import VideoFull, { type VideoFullRef } from "@/components/common/VideoFull";
import VoicealIcon2 from "@/assets/images/videoBox/VoicealIcon2.svg";
import VoiceaIcona from "@/assets/images/videoBox/VoiceaIcona.svg";
import CameraIcon from "@/assets/images/videoBox/CameraIcon.svg";
import MicIcon from "@/assets/images/videoBox/MicIcon.svg";
import RecordIcon from "@/assets/images/videoBox/RecordIcon.svg";
import DefinitionIconM from "@/assets/images/videoBox/DefinitionIconM.svg";
import DefinitionIconS from "@/assets/images/videoBox/DefinitionIconS.svg";
import {back} from "@/utils";
import { useFocusEffect } from '@react-navigation/native';
import { setStatusBarHidden } from 'expo-status-bar';

export default function PageView() {
    const videoRef = React.useRef<VideoFullRef | null>(null);
    // 方向盘参数（对齐 details.tsx，但缩小尺寸）
    const area = React.useMemo(() => scaleFont(150), []);
    const dotSize = React.useMemo(() => scaleFont(6), []);
    const edgeTouch = React.useMemo(() => scaleFont(84), []);
    const [currentAction, setCurrentAction] = React.useState<string>('');
    const [currentDefinition, setCurrentDefinition] = React.useState<boolean>(true);
    const [Voice, setVoice] = React.useState<boolean>(false);
    const rotateTimerRef = React.useRef<ReturnType<typeof setInterval> | null>(null);
    const pressStartAtRef = React.useRef<number>(0);
    const getStepDeg = React.useCallback(() => {
        const elapsed = Date.now() - (pressStartAtRef.current || Date.now());
        if (elapsed < 500) return 2;
        if (elapsed < 1500) return 4;
        if (elapsed < 3000) return 6;
        return 8;
    }, []);
    const startMove = React.useCallback((direction: 'up'|'down'|'left'|'right') => {
        setCurrentAction(direction.toUpperCase());
        pressStartAtRef.current = Date.now();
        try {
            const step = getStepDeg();
            if (direction === 'left') videoRef.current?.rotateYaw(-step);
            else if (direction === 'right') videoRef.current?.rotateYaw(step);
            else if (direction === 'up') videoRef.current?.rotatePitch(-step);
            else if (direction === 'down') videoRef.current?.rotatePitch(step);
        } catch {}
        if (rotateTimerRef.current) clearInterval(rotateTimerRef.current);
        rotateTimerRef.current = setInterval(() => {
            try {
                const step = getStepDeg();
                if (direction === 'left') videoRef.current?.rotateYaw(-step);
                else if (direction === 'right') videoRef.current?.rotateYaw(step);
                else if (direction === 'up') videoRef.current?.rotatePitch(-step);
                else if (direction === 'down') videoRef.current?.rotatePitch(step);
            } catch {}
        }, 60);
    }, [getStepDeg]);
    const stopMove = React.useCallback(() => {
        if (rotateTimerRef.current) {
            clearInterval(rotateTimerRef.current);
            rotateTimerRef.current = null;
        }
        setCurrentAction('');
        pressStartAtRef.current = 0;
    }, []);
    const onCenterPress = React.useCallback(() => {
        setCurrentAction('CENTER');
        setTimeout(() => setCurrentAction(''), 300);
    }, []);

    // 确认按钮点击
    const handleConfirm = () => {
        router.replace('/auth/login');
    };

    useFocusEffect(
        React.useCallback(() => {
            setStatusBarHidden(true, 'fade');
            return () => {
                setStatusBarHidden(false, 'fade');
            };
        }, [])
    );

    return (
        <>

            <View className="h-full w-full bg-white items-center justify-center " style={{
                backgroundColor: '#000'
            }}>
                    <VideoFull ref={videoRef} showHandleBtn={false} fullVoice={Voice}/>

                    <View className='absolute left-0 bottom-2' style={{ left: scaleFont(24), bottom: scaleFont(26) }}>
                        <View className='items-center justify-center' style={{ width: area, height: area }}>
                            <View style={{ width: area, height: area, backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: area / 2 }} />
                            <View style={{ position: 'absolute', top: scaleFont(26), left: area / 2 - dotSize / 2, width: dotSize, height: dotSize, backgroundColor: '#fff', borderRadius: dotSize / 2 }} />
                            <View style={{ position: 'absolute', bottom: scaleFont(26), left: area / 2 - dotSize / 2, width: dotSize, height: dotSize, backgroundColor: '#fff', borderRadius: dotSize / 2 }} />
                            <View style={{ position: 'absolute', left: scaleFont(26), top: area / 2 - dotSize / 2, width: dotSize, height: dotSize, backgroundColor: '#fff', borderRadius: dotSize / 2 }} />
                            <View style={{ position: 'absolute', right: scaleFont(26), top: area / 2 - dotSize / 2, width: dotSize, height: dotSize, backgroundColor: '#fff', borderRadius: dotSize / 2 }} />

                            <TouchableOpacity activeOpacity={1} onPressIn={() => startMove('up')} onPressOut={stopMove}
                                              style={{ position: 'absolute', top: scaleFont(8), left: area / 2 - edgeTouch / 2, width: edgeTouch, height: edgeTouch, backgroundColor: 'transparent' }} />
                            <TouchableOpacity activeOpacity={1} onPressIn={() => startMove('down')} onPressOut={stopMove}
                                              style={{ position: 'absolute', bottom: scaleFont(8), left: area / 2 - edgeTouch / 2, width: edgeTouch, height: edgeTouch, backgroundColor: 'transparent' }} />
                            <TouchableOpacity activeOpacity={1} onPressIn={() => startMove('left')} onPressOut={stopMove}
                                              style={{ position: 'absolute', left: scaleFont(8), top: area / 2 - edgeTouch / 2, width: edgeTouch, height: edgeTouch, backgroundColor: 'transparent' }} />
                            <TouchableOpacity activeOpacity={1} onPressIn={() => startMove('right')} onPressOut={stopMove}
                                              style={{ position: 'absolute', right: scaleFont(8), top: area / 2 - edgeTouch / 2, width: edgeTouch, height: edgeTouch, backgroundColor: 'transparent' }} />
                            <TouchableOpacity activeOpacity={0.8} onPress={onCenterPress}
                                              style={{ position: 'absolute', left: area / 2 - scaleFont(40) / 2, top: area / 2 - scaleFont(40) / 2, width: scaleFont(40), height: scaleFont(40), borderRadius: scaleFont(20), backgroundColor: 'transparent' }} />
                        </View>
                    </View>
                <TouchableOpacity onPress={()=>back()} className="absolute top-0 " style={{
                    width: scaleFont(24),
                    height: scaleFont(24),
                    left: scaleFont(24),
                    top: scaleFont(24),
                }}>
                    <WhiteLeftArrow></WhiteLeftArrow>
                </TouchableOpacity>
                <View className=' absolute h-full items-center justify-end' style={{
                    right: scaleFont(24),
                    bottom: 0,
                    paddingBottom: scaleFont(24),
                }}>

                    <TouchableOpacity onPress={()=>setVoice(!Voice)} style={styles.handleIcon}>
                        {
                            !Voice? <VoicealIcon2/>: <VoiceaIcona/>
                        }
                    </TouchableOpacity>
                    <TouchableOpacity onPress={()=>setCurrentDefinition(!currentDefinition)} style={styles.handleIcon}>
                        {currentDefinition?
                            <DefinitionIconM/>:
                            <DefinitionIconS/>
                        }
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.handleIcon}>
                        <CameraIcon/>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.handleIcon}>
                        <RecordIcon/>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.handleIcon}>
                        <MicIcon/>
                    </TouchableOpacity>
                </View>

            </View>
        </>

    );
};


const styles = StyleSheet.create({
    headerTitle: {
        fontSize: scaleFont(18),
        color: '#121A26'
    },
    handleIcon: {
        width: scaleFont(24),
        height: scaleFont(24),
        marginBottom: scaleFont(22)
    }
});