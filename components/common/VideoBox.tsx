import { Platform, TouchableOpacity, View, StyleSheet, ActivityIndicator, Dimensions } from 'react-native';
import { Image } from "@/components/ui/image";
import React, { useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from "react";
import { Text } from "@/components/ui/text";
import { router, useLocalSearchParams } from "expo-router";
import { scaleFont } from "@/styles/common";
import { Video, ResizeMode } from "expo-av";
import RecIcon from "@/assets/images/common/RecIcon";
import FullScreenIcon from "@/assets/images/videoBox/FullScreenIcon.svg";
import VoiceaIcon from "@/assets/images/videoBox/VoiceaIcon.svg";
import VoiceaIcona from "@/assets/images/videoBox/VoiceaIcona.svg";
import DirectionIcon from "@/assets/images/videoBox/DirectionIcon.svg";
import DefinitionIcon from "@/assets/images/videoBox/DefinitionIcon";
import DefinitionIconA from "@/assets/images/videoBox/DefinitionIcona";
import RoamIcon from "@/assets/images/videoBox/RoamIcon.svg";
import L10Icon from "@/assets/images/status/l10Icon";
import PlayIcon from "@/assets/images/status/playIcon";
import PauseIcon from "@/assets/images/status/PauseIcon";
import R10Icon from "@/assets/images/status/r10Icon";
import WebviewVideo, { WebviewVideoRef } from "@/components/common/WebviewVideo";
import * as MediaLibrary from "expo-media-library";
import * as FileSystem from 'expo-file-system';
import ViewShot from "react-native-view-shot";
import Constants from "expo-constants";
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

const VideoQualityList = [
    { name: 'Prioritize alarms ' },
    { name: '360P Smooth' },
    { name: '2K HD' },
];

export type VideoBoxRef = {
    rotateYaw: (deg: number) => void;
    rotatePitch: (deg: number) => void;
    takeSnapshot: () => Promise<void> | void;
};

type VideoBoxProps = {
    showHandleBtn?: boolean,
    streamUrl?: string,
    currentTimeSeconds?: number,
    onProgress?: (seconds: number) => void,
    qualitySources?: { name: string; uri: string }[],
    onQualityChange?: (payload: { index: number; name: string; uri: string }) => void,
    onMuteChange?: (muted: boolean) => void,
    height?: any
};

function VideoBoxInner({
    showHandleBtn = true,
    streamUrl,
    currentTimeSeconds,
    onProgress,
    qualitySources,
    onQualityChange,
    onMuteChange,
    height
}: VideoBoxProps, ref: React.Ref<VideoBoxRef>) {
    const videoRef = useRef<Video | null>(null);
    const webrtcRef = useRef<WebviewVideoRef | null>(null);
    const params = useLocalSearchParams();
    const [voice, setVoice] = useState(false);
    const [currentQuality, setCurrentQuality] = useState(false);
    const [currentSourceUrl, setCurrentSourceUrl] = useState(streamUrl);
    const wasPlayingRef = useRef(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [controlsVisible, setControlsVisible] = useState(false);
    const hideTimerRef = useRef<any>(null);
    const [nowStr, setNowStr] = useState('');
    const [videoHeight, setVideoHeight] = useState(scaleFont(221)); //
    const [isMinHeight, setIsMinHeight] = useState(true); //
    const [showWebView, setShowWebView] = useState(true); //
    const viewRef = useRef<ViewShot | null>(null);
    const [snapshotUri, setSnapshotUri] = useState<string | null>(''); // 保存截图的URI
    const pendingSaveFromWebviewRef = useRef(false); // Android 使用 WebView 截图后待保存标记

    const viewHeight = Dimensions.get('window').height;
    const insets = useSafeAreaInsets();

    const clearHideTimer = useCallback(() => {
        if (hideTimerRef.current) {
            clearTimeout(hideTimerRef.current);
            hideTimerRef.current = null;
        }
    }, []);

    const transientShowControls = useCallback((ms: number = 3000) => {
        setControlsVisible(true);
        clearHideTimer();
        hideTimerRef.current = setTimeout(() => {
            setControlsVisible(false);
            hideTimerRef.current = null;
        }, ms);
    }, [clearHideTimer]);

    const cutVideoHeight = useCallback(() => {
        if (isMinHeight) {
            setIsMinHeight(false)
            if (Platform.OS === 'android') {
                setVideoHeight(viewHeight - scaleFont(136))
            } else {
                setVideoHeight(viewHeight - scaleFont(140) - insets.top)
            }
        } else {
            setIsMinHeight(true)
            setVideoHeight(scaleFont(221))
        }
    }, [isMinHeight])

    // 预计算一些尺寸，避免每次 render 都重复计算
    const sizes = useMemo(() => ({
        recWidth: scaleFont(48),
        recHeight: scaleFont(26),
        leftOffset: scaleFont(16),
        topOffset: scaleFont(16),
        bottomBarBottom: scaleFont(20),
        bottomBarHeight: scaleFont(40),
        bottomBarPadding: scaleFont(28),
        iconWH: scaleFont(20),
        qualityItemHeight: scaleFont(56),
        qualityItemPadding: scaleFont(16),
        dividerWidth: scaleFont(40),
        dividerHeight: scaleFont(1.5, 4),
        headerGapTop: scaleFont(20),
        headerGapBottom: scaleFont(28),
        headerSideWH: scaleFont(32),
        checkWH: scaleFont(16),
        videoTextSize: scaleFont(12),
        videoWidth: scaleFont(208, 2),
        videoHeight: scaleFont(208),
    }), []);

    // 稳定的回调，避免子组件重复渲染
    const handleToggleVoice = useCallback(() => {
        setVoice(prev => {
            const next = !prev;
            onMuteChange?.(!next);
            // 同步到 WebRTC 页面的静音
            try { webrtcRef.current?.setMuted(!next); } catch { }
            // 如果切换前是在播放，切换静音后保持播放
            if (wasPlayingRef.current) {
                const v = videoRef.current;
                // 使用微任务避免与同帧属性更新竞争
                Promise.resolve().then(() => v?.playAsync().catch(() => { }));
            }
            return next;
        });
    }, [onMuteChange]);


    const takeSnapshot = async () => {
        try {
            console.log('开始截图，平台:', Platform.OS);

            // Android: 使用 WebView 内注入截图，避免原生对 WebView 的黑屏捕获
            if (Platform.OS === 'android') {
                pendingSaveFromWebviewRef.current = true;
                console.log('Android平台，使用WebView截图');
                // 先提示缩略图区域展示（等回传再替换）
                try {
                    webrtcRef.current?.captureWebView?.();
                    console.log('已调用WebView截图方法');
                } catch (e) {
                    console.log('调用WebView截图方法失败:', e);
                }
                return;
            }

            // iOS: 直接使用 ViewShot 捕获，再保存到相册
            console.log('iOS平台，使用ViewShot截图');
            const perm = await MediaLibrary.requestPermissionsAsync();
            if (!perm.granted) {
                console.log('未授予相册权限');
                return;
            }

            if (!viewRef?.current?.capture) {
                console.log('ViewShot ref or capture method is not available');
                return;
            }
            const uri = await viewRef.current.capture();
            if (!uri) {
                console.log('ViewShot截图失败，返回的URI为空');
                return;
            }

            console.log('iOS截图成功，URI:', uri);
            setSnapshotUri(uri);
            setTimeout(() => { setSnapshotUri(''); }, 2000);

            const asset = await MediaLibrary.createAssetAsync(uri);
            const album = await MediaLibrary.getAlbumAsync('expoGo');
            if (!album) {
                await MediaLibrary.createAlbumAsync('expoGo', asset, false);
            } else {
                await MediaLibrary.addAssetsToAlbumAsync(asset, album, false);
            }
            console.log('iOS截图已保存到相册');
        } catch (error) {
            console.log('保存图片失败：', error);
        }
    };

    const handleFullscreen = useCallback(() => {
        router.push({
            pathname: "/camera/fullscreen", params: {
                ...params
            }
        });
    }, []);
    const handleRoam = useCallback(() => {
        router.push({
            pathname: "/camera/vrView", params: {
                ...params
            }
        });
    }, []);


    const handleSeek = useCallback(async (deltaMs: number) => {
        const v = videoRef.current;
        if (!v) return;
        try {
            const status: any = await v.getStatusAsync();
            const pos = typeof status.positionMillis === 'number' ? status.positionMillis : 0;
            const dur = typeof status.durationMillis === 'number' ? status.durationMillis : Math.max(0, pos + deltaMs);
            const next = Math.max(0, Math.min(dur, pos + deltaMs));
            await v.setPositionAsync(next);
            if (status.isPlaying) {
                await v.playAsync();
            }
            transientShowControls();
        } catch { }
    }, [transientShowControls]);

    const handleTogglePlay = useCallback(async () => {
        const v = videoRef.current;
        if (!v) return;
        try {
            const status: any = await v.getStatusAsync();
            if (status.isPlaying) {
                await v.pauseAsync();
            } else {
                await v.playAsync();
            }
            transientShowControls();
        } catch { }
    }, [transientShowControls]);

    // External seek control
    React.useEffect(() => {
        if (currentTimeSeconds == null) return;
        const v = videoRef.current;
        if (!v) return;
        v.setPositionAsync(Math.max(0, Math.floor(currentTimeSeconds * 1000))).catch(() => { });
    }, [currentTimeSeconds]);

    // 当外部 streamUrl 更新时，同步到当前源
    React.useEffect(() => {
        setCurrentSourceUrl(streamUrl);
    }, [streamUrl]);

    React.useEffect(() => {
        return () => {
            clearHideTimer();
        };
    }, [clearHideTimer]);

    // 顶部时间动态处理（YYYY/MM/DD HH:mm:ss）
    React.useEffect(() => {
        const updateNow = () => {
            const d = new Date();
            const yyyy = d.getFullYear();
            const mm = String(d.getMonth() + 1).padStart(2, '0');
            const dd = String(d.getDate()).padStart(2, '0');
            const hh = String(d.getHours()).padStart(2, '0');
            const mi = String(d.getMinutes()).padStart(2, '0');
            const ss = String(d.getSeconds()).padStart(2, '0');
            setNowStr(`${yyyy}/${mm}/${dd} ${hh}:${mi}:${ss}`);
        };
        updateNow();
        const timer = setInterval(updateNow, 1000);
        return () => clearInterval(timer);
    }, []);

    // 视角旋转：左/右/Yaw，上/下/Pitch
    const rotateYaw = useCallback((deg: number) => {
        try { webrtcRef.current?.rotate({ yawDeg: deg }); } catch { }
    }, []);
    const rotatePitch = useCallback((deg: number) => {
        try { webrtcRef.current?.rotate({ pitchDeg: deg }); } catch { }
    }, []);

    // 暴露命令式 API 给父组件
    useImperativeHandle(ref, () => ({
        rotateYaw,
        rotatePitch,
        takeSnapshot
    }), [rotateYaw, rotatePitch]);

    return (
        <>
            <View className="w-full bg-white relative ">
                {
                    !showWebView ? null :
                        <ViewShot ref={viewRef}>
                            <WebviewVideo
                                ref={webrtcRef}
                                backgroundColor="#000"
                                sourceUri={streamUrl}
                                height={videoHeight}
                                onEvent={async (e: any) => {
                                    if (!e || !e.type) return;
                                    if (e.type === 'web_ready') {
                                        // WebView 加载完成后注入播放源，并显示控件 3 秒
                                        try {
                                            const raw = streamUrl as any;
                                            const isMp4 = (typeof raw === 'string' && /\.mp4(\?|$)/i.test(raw)) || typeof raw === 'number';
                                            if (isMp4) {
                                                const url = raw.uri
                                                webrtcRef.current?.setMp4?.({ url });
                                            } else {
                                                const url = String(raw || '').trim();
                                                webrtcRef.current?.setQuality?.({ endpoint: url });
                                            }
                                        } catch { }
                                        transientShowControls(3000);
                                        return;
                                    }
                                    if (e.type === 'WEBVIEW_CAPTURE_SUCCESS') {
                                        const base64 = e?.payload?.image;
                                        if (base64) {
                                            console.log('Android截图成功，base64长度:', base64.length);
                                            // 预览：直接展示（base64 也可展示），随后 2 秒清理
                                            setSnapshotUri(base64);
                                            setTimeout(() => { setSnapshotUri(''); }, 2000);

                                            // 如果是发起了保存请求，则将 base64 写入文件并保存至相册
                                            if (pendingSaveFromWebviewRef.current) {
                                                try {
                                                    const hasPerm = await MediaLibrary.requestPermissionsAsync();
                                                    if (!hasPerm.granted) {
                                                        console.log('未授予相册权限');
                                                    } else {
                                                        // 确保base64格式正确
                                                        let cleanBase64 = base64;
                                                        if (base64.includes('base64,')) {
                                                            cleanBase64 = base64.split('base64,')[1];
                                                        } else if (base64.startsWith('data:image/')) {
                                                            cleanBase64 = base64.replace(/^data:image\/\w+;base64,/, '');
                                                        }

                                                        const fsAny = FileSystem as any;
                                                        const cacheDir = (fsAny.cacheDirectory || fsAny.documentDirectory || '') as string;
                                                        const fileUri = `${cacheDir}capture_${Date.now()}.png`;

                                                        console.log('保存截图到文件:', fileUri);
                                                        await FileSystem.writeAsStringAsync(fileUri, cleanBase64 as any, { encoding: 'base64' as any });

                                                        const asset = await MediaLibrary.createAssetAsync(fileUri);
                                                        console.log('截图已保存到相册:', asset.id);

                                                        const album = await MediaLibrary.getAlbumAsync('expoGo');
                                                        if (!album) {
                                                            await MediaLibrary.createAlbumAsync('expoGo', asset, false);
                                                        } else {
                                                            await MediaLibrary.addAssetsToAlbumAsync(asset, album, false);
                                                        }
                                                    }
                                                } catch (err) {
                                                    console.log('Android 保存截图失败：', err);
                                                } finally {
                                                    pendingSaveFromWebviewRef.current = false;
                                                }
                                            }
                                        } else {
                                            console.log('Android截图失败：base64为空');
                                        }
                                        return;
                                    }
                                    if (e.type === 'WEBVIEW_CAPTURE_ERROR') {
                                        // 失败时不处理 UI，仅记录日志
                                        console.log('WEBVIEW_CAPTURE_ERROR', e?.payload?.error);
                                        return;
                                    }
                                }}
                            />
                        </ViewShot>
                }
                {/*{isLoading && (*/}
                {/*    <View style={styles.loadingOverlay}>*/}
                {/*        <ActivityIndicator size="large" color="#FFFFFF" />*/}
                {/*        <Text className="text-white font-['Roboto'] font-medium" style={{ marginTop: 8, fontSize: scaleFont(12) }}>Loading...</Text>*/}
                {/*    </View>*/}
                {/*)}*/}
                {/*<View className="absolute top-5 left-6 Z-2" style={{*/}
                {/*    width: sizes.recWidth,*/}
                {/*    height: sizes.recHeight,*/}
                {/*    position: 'absolute',*/}
                {/*    left: sizes.leftOffset,*/}
                {/*    top: sizes.topOffset,*/}
                {/*    zIndex: 1,*/}
                {/*}}>*/}
                {/*    <RecIcon/>*/}
                {/*</View>*/}
                <Text
                    className="absolute top-5 right-6 Z-2 justify-center text-white text-xs font-bold font-['Roboto']   [text-shadow:_0px_1px_3px_rgb(0_0_0_/_0.25)]"
                    style={{
                        fontSize: sizes.videoTextSize,
                    }}>{nowStr}
                </Text>

                {/* 点击视频区域，显示控制条 3 秒 */}
                {/*<TouchableOpacity*/}
                {/*    activeOpacity={1}*/}
                {/*    onPress={() => transientShowControls(3000)}*/}
                {/*    style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, zIndex: 1 }}*/}
                {/*/>*/}

                {/*{controlsVisible && (*/}
                {/*<TouchableOpacity activeOpacity={0.7} onPress={() => handleSeek(-10000)} className="w-6 h-6 absolute overflow-hidden left-[35%] top-[50%]" style={{*/}
                {/*    transform: [{translateX: '-50%'}, {translateY: '-50%'}],*/}
                {/*    width: scaleFont(24),*/}
                {/*    height: scaleFont(24),*/}
                {/*    zIndex: 3*/}
                {/*}}>*/}
                {/*    <L10Icon></L10Icon>*/}
                {/*</TouchableOpacity>)}*/}
                {/*{controlsVisible && (*/}
                {/*<TouchableOpacity activeOpacity={0.7} onPress={handleTogglePlay} className="w-10 h-10 absolute left-[50%] top-[50%]" style={{*/}
                {/*    transform: [{translateX: '-40%'}, {translateY: '-50%'}],*/}
                {/*    width: scaleFont(40),*/}
                {/*    height: scaleFont(40),*/}
                {/*    zIndex: 3*/}
                {/*}}>*/}
                {/*    {isPlaying ? <PauseIcon/> : <PlayIcon/>}*/}
                {/*</TouchableOpacity>)}*/}
                {/*{controlsVisible && (*/}
                {/*<TouchableOpacity activeOpacity={0.7} onPress={() => handleSeek(10000)} className="w-6 h-6 absolute overflow-hidden left-[65%] top-[50%]" style={{*/}
                {/*    transform: [{translateX: '-60%'}, {translateY: '-50%'}],*/}
                {/*    width: scaleFont(24),*/}
                {/*    height: scaleFont(24),*/}
                {/*    zIndex: 3*/}
                {/*}}>*/}
                {/*    <R10Icon></R10Icon>*/}
                {/*</TouchableOpacity>)}*/}
                <View className="absolute left-0 w-full flex-row  justify-between  z-10" style={{
                    bottom: sizes.bottomBarBottom,
                    zIndex: 8,
                    height: sizes.iconWH,
                    paddingHorizontal: sizes.bottomBarPadding
                }}>
                    <TouchableOpacity onPress={handleToggleVoice} style={{
                        width: sizes.iconWH,
                        height: sizes.iconWH,
                    }}>
                        {
                            voice ? <VoiceaIcona width={sizes.iconWH} height={sizes.iconWH} /> : <VoiceaIcon width={sizes.iconWH} height={sizes.iconWH} />
                        }

                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => setCurrentQuality(!currentQuality)} style={{
                        width: scaleFont(24),
                        height: scaleFont(20),
                    }}>
                        {
                            currentQuality ? <DefinitionIconA /> : <DefinitionIcon />
                        }

                    </TouchableOpacity>
                    <TouchableOpacity onPress={handleRoam} style={{
                        width: sizes.iconWH,
                        height: sizes.iconWH
                    }}>
                        <RoamIcon width={sizes.iconWH} height={sizes.iconWH} />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => cutVideoHeight()} style={{
                        width: sizes.iconWH,
                        height: sizes.iconWH
                    }}>
                        <DirectionIcon width={sizes.iconWH} height={sizes.iconWH} />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={handleFullscreen} style={{
                        width: sizes.iconWH,
                        height: sizes.iconWH
                    }}>
                        <FullScreenIcon width={sizes.iconWH} height={sizes.iconWH} />
                    </TouchableOpacity>
                </View>

                <LinearGradient className="absolute"
                    colors={['rgba(0,0,0,0.7)', 'rgba(0,0,0,0)']}  // 从深到浅（下到上）
                    start={{ x: 0.5, y: 1 }}   // 渐变起点在底部中间
                    end={{ x: 0.5, y: 0 }}     // 渐变终点在顶部中间  // 控制渐变终点
                    style={{
                        position: 'absolute',
                        left: scaleFont(0),
                        width: '100%',
                        bottom: scaleFont(0),
                        zIndex: 6,
                        height: scaleFont(64),
                    }}>
                </LinearGradient>
                {/* 显示截图的区域 */}
                {
                    snapshotUri ? <View className="absolute" style={{
                        width: scaleFont(84),
                        height: scaleFont(48),
                        top: scaleFont(54),
                        left: scaleFont(16)
                    }}>
                        <Image className=" w-full h-full z-1 " size="none" source={{ uri: snapshotUri as string }}
                            alt="image"></Image>
                    </View> : null
                }
            </View>
        </>
    );
}
const styles = StyleSheet.create({
    videoPreview: {
        // width: '100%',
        width: scaleFont(208, 4),
        height: scaleFont(221),
    },
    loadingOverlay: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(0,0,0,0.25)',
        zIndex: 2,
    },
});

const VideoBox = React.forwardRef<VideoBoxRef, VideoBoxProps>(VideoBoxInner);
export default React.memo(VideoBox);
