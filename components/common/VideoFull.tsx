import {Platform, TouchableOpacity, View, StyleSheet, Dimensions, Animated, Easing} from 'react-native';
import {Image} from "@/components/ui/image";
import React, {useEffect, useRef, useState, useImperativeHandle, useCallback, useMemo} from "react";
import {Text} from "@/components/ui/text";
import {router, useLocalSearchParams} from "expo-router";
import {scaleFont} from "@/styles/common";
import {ResizeMode, Video} from "expo-av";
import { useVideoLifecycle } from "@/utils/video/useVideoLifecycle";
import RecIcon from "@/assets/images/common/RecIcon";
import VoiceaIcon from "@/assets/images/videoBox/VoiceaIcon.svg";
import VoiceaIcona from "@/assets/images/videoBox/VoiceaIcona.svg";
import DirectionIcon from "@/assets/images/videoBox/DirectionIcon.svg";
import DefinitionIcon from "@/assets/images/videoBox/DefinitionIcon";
import DefinitionIconA from "@/assets/images/videoBox/DefinitionIcon"
import CloseIcon from "@/assets/images/videoBox/CloseIcon";
import DefinitionIcona from "@/assets/images/videoBox/DefinitionIcona";
import CheckIcon from "@/assets/images/tab1/CheckIcon";
import {Drawer, DrawerBackdrop, DrawerBody, DrawerContent, DrawerFooter} from "@/components/ui/drawer";
import {Box} from "@/components/ui/box";
import {setScreenOrientation} from "@/utils";
import * as ScreenOrientation from 'expo-screen-orientation';
import {useNavigation, useFocusEffect} from '@react-navigation/native';
import WebviewVideo, { type WebviewVideoRef } from "@/components/common/WebviewVideo";

export type VideoFullRef = {
    rotateYaw: (deg: number) => void;
    rotatePitch: (deg: number) => void;
    setMuted?: (muted: boolean) => void;
    setQuality?: (endpoint: string) => void;
};

function VideoFullInner({showHandleBtn = true,fullVoice=false}: { showHandleBtn?: boolean, fullVoice: boolean }, ref: React.Ref<VideoFullRef>) {
    const videoRef = useRef<Video | null>(null);
    const webrtcRef = useRef<WebviewVideoRef | null>(null);
    const params = useLocalSearchParams();
    const [definitionDrawer, setDefinitionDrawer] = React.useState(false);
    const [voice, setVoice] = React.useState(fullVoice);
    const {streamUrl} = params;
    const [currentQuality, setCurrentQuality] = React.useState(0);
    const [isReady, setIsReady] = React.useState(false);
    const fadeAnim = React.useRef(new Animated.Value(0)).current;
    const [currentTime, setCurrentTime] = React.useState(new Date());
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

    // 时间格式化函数 - 使用 useMemo 优化性能
    const formatTime = useCallback((date: Date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        const seconds = String(date.getSeconds()).padStart(2, '0');
        return `${year}/${month}/${day} ${hours}:${minutes}:${seconds}`;
    }, []);

    // 启动时间更新定时器
    const startTimeUpdate = useCallback(() => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
        }
        intervalRef.current = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000); // 每秒更新一次
    }, []);

    // 停止时间更新定时器
    const stopTimeUpdate = useCallback(() => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
    }, []);

    useFocusEffect(
        React.useCallback(() => {
            console.log('页面显示 - useFocusEffect');
            // @ts-ignore
            setScreenOrientation(ScreenOrientation.OrientationLock.LANDSCAPE);
            // 页面显示时启动时间更新
            startTimeUpdate();
            
            return () => {
                console.log('页面隐藏 - useFocusEffect cleanup');
                // @ts-ignore
                setScreenOrientation(ScreenOrientation.OrientationLock.PORTRAIT);
                // 页面隐藏时停止时间更新
                stopTimeUpdate();
            };
        }, [startTimeUpdate, stopTimeUpdate])
    );

    // 组件卸载时清理定时器
    useEffect(() => {
        return () => {
            stopTimeUpdate();
        };
    }, [stopTimeUpdate]);
    const VideoQualityList = [
        {
            name: 'Prioritize alarms '
        },
        {
            name: '360P Smooth'
        },
        {
            name: '2K HD'
        }
    ]

    const Back = () => {
        if (Platform.OS === 'web') {
            window.history.back();
        } else {
            router.back();
        }
    };

    const videoKey = `VideoFull:${streamUrl}`;
    const { onLoad, onError } = useVideoLifecycle(videoRef as React.RefObject<Video>, { key: videoKey, autoPlay: true, retry: { maxAttempts: 3, backoffMs: 1000 } });

    const handleWebEvent = React.useCallback((evt: {type: string; payload?: any}) => {
        if (evt?.type === 'web_ready') {
            setIsReady(true);
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 200,
                easing: Easing.out(Easing.quad),
                useNativeDriver: true,
            }).start();
        }
    }, [fadeAnim]);

    // 暴露命令式控制，给全屏页方向盘调用
    useImperativeHandle(ref, () => ({
        rotateYaw: (deg: number) => {
            try { webrtcRef.current?.rotate({ yawDeg: deg }); } catch {}
        },
        rotatePitch: (deg: number) => {
            try { webrtcRef.current?.rotate({ pitchDeg: deg }); } catch {}
        },
        setMuted: (muted: boolean) => {
            try { webrtcRef.current?.setMuted(muted); } catch {}
        },
        setQuality: (endpoint: string) => {
            try { webrtcRef.current?.setQuality({ endpoint }); } catch {}
        },
    }), []);

    return (
        <>
            <View className="w-full h-full bg-white relative ">
                <Animated.View style={{
                    height: '100%',
                    width: '100%',
                    opacity: isReady ? fadeAnim : 0,
                }}>
                    <WebviewVideo ref={webrtcRef} height='100%' sourceUri={streamUrl} backgroundColor="#000" onEvent={handleWebEvent}/>
                </Animated.View>

                {!isReady && (
                    <View style={styles.blackPlaceholder} />
                )}

                {/*<Image className="absolute top-0 left-0 w-full h-full z-1 " size="none" style={{*/}
                {/*    width: '100%',*/}
                {/*    height: '100%',*/}
                {/*}} source={require('@/assets/images/temp/2222.png')} alt="image"></Image>*/}
                {/*<View className="absolute top-5 left-6 Z-2" style={{*/}
                {/*    width: scaleFont(54),*/}
                {/*    height: scaleFont(28),*/}
                {/*    position: 'absolute',*/}
                {/*    left: scaleFont(66),*/}
                {/*    top: scaleFont(24),*/}
                {/*    zIndex: 1,*/}
                {/*}}>*/}
                {/*    <RecIcon/>*/}
                {/*</View>*/}
                <Text
                    className="absolute top-5 right-6 Z-2 justify-center text-white text-xs font-bold font-['Roboto']   [text-shadow:_0px_1px_3px_rgb(0_0_0_/_0.25)]"
                    style={{
                        fontSize: scaleFont(12),
                        top: scaleFont(24),
                    }}>
                    {formatTime(currentTime)}
                </Text>

                {
                    showHandleBtn ? <View className="absolute flex-row left-0 justify-between w-full" style={{
                        bottom: scaleFont(20),
                        height: scaleFont(40),
                        zIndex: 8,
                        paddingHorizontal: scaleFont(28)
                    }}>
                        <TouchableOpacity onPress={() => setVoice(!voice)} style={{
                            width: scaleFont(40),
                            height: scaleFont(40)
                        }}>
                            {
                                voice ? <VoiceaIcona/> : <VoiceaIcon/>
                            }

                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => setDefinitionDrawer(!definitionDrawer)} style={{
                            width: scaleFont(40),
                            height: scaleFont(40)
                        }}>
                            {
                                definitionDrawer ? <DefinitionIcona/> : <DefinitionIcon/>
                            }

                        </TouchableOpacity>
                    </View> : null
                }

            </View>
            <Drawer
                isOpen={definitionDrawer}
                size="none"
                anchor="bottom"
                onClose={() => {
                    setDefinitionDrawer(false);
                }}
            >
                <DrawerBackdrop className=""/>
                <DrawerContent className="rounded-t-lg pt-0 py-0 " style={{
                    borderTopLeftRadius: 24,
                    borderTopRightRadius: 24,
                }}>
                    <DrawerBody className="px-6 py-8 bg-white pt-0">
                        <View className="items-center justify-center">
                            <Box data-layer="Divider" className="Divider w-10 h-1.5 bg-gray-200 rounded-full " style={{
                                width: scaleFont(40),
                                height: scaleFont(1.5, 4),
                            }}></Box>

                            <View className="flex-row items-center justify-between w-full" style={{
                                marginTop: scaleFont(20),
                                marginBottom: scaleFont(28)
                            }}>
                                <TouchableOpacity onPress={() => setDefinitionDrawer(false)} style={{
                                    width: scaleFont(32),
                                    height: scaleFont(32)
                                }}>
                                    <CloseIcon></CloseIcon>
                                </TouchableOpacity>
                                <Text
                                    className="text-center justify-center text-gray-900 text-base font-bold font-['Roboto'] leading-relaxed tracking-tight">Video
                                    quality
                                </Text>
                                <View style={{
                                    width: scaleFont(32),
                                    height: scaleFont(32)
                                }}>

                                </View>
                            </View>

                            {
                                VideoQualityList.map((item, index) => (
                                    <TouchableOpacity key={index}
                                                      onPress={() => setCurrentQuality(index)}
                                                      className="w-full flex-row items-center justify-between  relative bg-gray-50 rounded-xl  outline outline-1 outline-offset-[-1px] overflow-hidden"
                                                      style={{
                                                          backgroundColor: index === currentQuality ? '#F9FAFB' : '#FFFFFF',
                                                          height: scaleFont(56),
                                                          paddingHorizontal: scaleFont(16)
                                                      }}>
                                        <Text
                                            className="justify-start text-gray-900 text-sm font-bold font-['Roboto'] "
                                            style={{
                                                fontSize: scaleFont(14)
                                            }}>Prioritize
                                            alarms
                                        </Text>
                                        <View style={{
                                            width: scaleFont(16),
                                            height: scaleFont(16)
                                        }}>
                                            {
                                                currentQuality == index ? <CheckIcon/> : null
                                            }

                                        </View>
                                    </TouchableOpacity>
                                ))
                            }
                        </View>
                    </DrawerBody>
                </DrawerContent>
            </Drawer>
        </>
    );
}
const styles = StyleSheet.create({
    blackPlaceholder: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        backgroundColor: '#000'
    },
});

const VideoFull = React.forwardRef<VideoFullRef, { showHandleBtn?: boolean }>(VideoFullInner);
export default React.memo(VideoFull);