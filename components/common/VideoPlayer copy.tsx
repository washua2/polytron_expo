import {Platform, TouchableOpacity, View, StyleSheet, ActivityIndicator,Alert} from 'react-native';
import {Image} from "@/components/ui/image";
import React, {useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState} from "react";
import {Text} from "@/components/ui/text";
import {router, useLocalSearchParams} from "expo-router";
import {scaleFont} from "@/styles/common";
import {Video, ResizeMode} from "expo-av";
import { useVideoLifecycle } from "@/utils/video/useVideoLifecycle";
import FullScreenIcon from "@/assets/images/videoBox/FullScreenIcon.svg";
import VoiceaIcon from "@/assets/images/videoBox/VoiceaIcon.svg";
import VoiceaIcona from "@/assets/images/videoBox/VoiceaIcona.svg";
import CameraIcon from "@/assets/images/videoBox/CameraIcon.svg";
import MoM2x from "@/assets/images/videoBox/MoM2x.svg";
import L10Icon from "@/assets/images/status/l10Icon";
import PlayIcon from "@/assets/images/status/playIcon";
import PauseIcon from "@/assets/images/status/PauseIcon";
import R10Icon from "@/assets/images/status/r10Icon";
import ViewShot from 'react-native-view-shot';
import * as MediaLibrary from 'expo-media-library';
import WebviewVideo, {WebviewVideoRef} from "@/components/common/WebviewVideo";
const VideoQualityList = [
    { name: 'Prioritize alarms ' },
    { name: '360P Smooth' },
    { name: '2K HD' },
];

export type VideoBoxRef = {
    rotateYaw: (deg: number) => void;
    rotatePitch: (deg: number) => void;
};

type VideoBoxProps = {
    showHandleBtn?: boolean,
    showNowStr?: boolean,
    streamUrl?: string,
    currentTimeSeconds?: number,
    onProgress?: (seconds: number) => void,
    qualitySources?: { name: string; uri: string }[],
    onQualityChange?: (payload: { index: number; name: string; uri: string }) => void,
    onMuteChange?: (muted: boolean) => void,
    height?:any,
    // 新增时间轴同步相关属性
    enableTimelineSync?: boolean,
    onTimelineSync?: (seconds: number) => void,
    timelineSyncThreshold?: number, // 时间同步阈值（秒）
    // 新增视频时长相关属性
    onDurationChange?: (durationSeconds: number) => void,
};

function VideoBoxInner({
    showHandleBtn = true,
    showNowStr = true,
    streamUrl,
    currentTimeSeconds,
    onProgress,
    qualitySources,
    onQualityChange,
    onMuteChange,
    enableTimelineSync = false,
    onTimelineSync,
    timelineSyncThreshold = 1, // 默认1秒阈值
    onDurationChange,
}: VideoBoxProps, ref: React.Ref<VideoBoxRef>) {
    const viewRef = useRef<ViewShot|null>(null);
    const videoRef = useRef<Video | null>(null);
    const params = useLocalSearchParams();
    const [voice, setVoice] = useState(false);
    const [currentQuality, setCurrentQuality] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [currentSourceUrl, setCurrentSourceUrl] = useState(streamUrl);
    const wasPlayingRef = useRef(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [controlsVisible, setControlsVisible] = useState(true);
    const hideTimerRef = useRef<any>(null);
    const [nowStr, setNowStr] = useState('');
    const [videoHeight, setVideoHeight] = useState(scaleFont(221)); //
    const [snapshotUri, setSnapshotUri] = useState<string | null>(''); // 保存截图的URI
    const webrtcRef = useRef<WebviewVideoRef | null>(null);

    // 时间轴同步相关状态
    const lastSyncTimeRef = useRef<number>(0);
    const isSeekingRef = useRef<boolean>(false);
    const syncTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const clearHideTimer = useCallback(() => {
        if (hideTimerRef.current) {
            clearTimeout(hideTimerRef.current);
            hideTimerRef.current = null;
        }
    }, []);

    const takeSnapshot = async () => {

        try {
            // const { status } = await MediaLibrary.requestPermissionsAsync(true);
            // if (status !== 'granted') {
            //     Alert.alert('You need media library permission to save the file.');
            //     return;
            // }
            // 捕获视图
            if (!viewRef?.current?.capture) {
                console.log('ViewShot ref or capture method is not available');
                return;
            }
            
            const uri = await viewRef.current.capture();
            console.log('图片已保存到:', uri);
            if (uri) {
                // 保存截图URI到状态，用于在页面上显示
                setSnapshotUri(uri);
                setTimeout(()=>{
                    setSnapshotUri('')
                }, 2000)

                const asset = await MediaLibrary.createAssetAsync(uri);

                // 先检查相册是否存在
                const album = await MediaLibrary.getAlbumAsync('expoGo');
                if (!album) {
                    // 如果不存在则创建
                    await MediaLibrary.createAlbumAsync('expoGo', asset, false);
                } else {
                    // 如果已存在则添加
                    await MediaLibrary.addAssetsToAlbumAsync(asset, 'expoGo');
                }
                // Alert.alert('The picture has been successfully saved to the album！');
            }
        } catch (error) {
            console.log('保存图片失败：', error)
            // Alert.alert('保存图片失败，请重试。' + error);
        }
    };


    const transientShowControls = useCallback((ms: number = 3000) => {
        setControlsVisible(true);
        clearHideTimer();
        hideTimerRef.current = setTimeout(() => {
            setControlsVisible(false);
            hideTimerRef.current = null;
        }, ms);
    }, [clearHideTimer]);

    // 预计算一些尺寸，避免每次 render 都重复计算
    const sizes = useMemo(() => ({
        recWidth: scaleFont(48),
        recHeight: scaleFont(26),
        leftOffset: scaleFont(16),
        topOffset: scaleFont(16),
        bottomBarBottom: scaleFont(10),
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
        videoWidth: scaleFont(208,6),
        videoHeight: scaleFont(208),
    }), []);

    // 稳定的回调，避免子组件重复渲染
    const handleToggleVoice = useCallback(() => {

    }, [onMuteChange]);

    const handleFullscreen = useCallback(() => {
        router.push('/camera/fullscreen');
    }, []);
    const handleRoam = useCallback(() => {
        // router.push('');
    }, []);
    const videoKey = `VideoBox:${currentSourceUrl}`;
    const { onLoad, onError } = useVideoLifecycle(videoRef as React.RefObject<Video>, { key: videoKey, autoPlay: false, retry: { maxAttempts: 3, backoffMs: 1000 } });

    // 包装生命周期，叠加本地 loading 控制
    const handleLoadStart = useCallback(() => {
        setIsLoading(true);
    }, []);

    const handleReadyForDisplay = useCallback(() => {
        // 一旦首帧可显示即可认为加载完成
        setIsLoading(false);
    }, []);

    const handleLoad = useCallback(() => {
        onLoad?.();
        setIsLoading(false);
    }, [onLoad]);

    const handleError = useCallback((e: any) => {
        onError?.(e);
        setIsLoading(false);
    }, [onError]);

    // 节流 progress 回调，降低高频状态更新
    const lastEmitRef = useRef<number>(0);
    const onPlaybackStatusUpdate = useCallback((status: any) => {
        if (!status) return;
        
        // 获取视频时长并通知父组件
        if (status.durationMillis && onDurationChange) {
            const durationSeconds = Math.floor(status.durationMillis / 1000);
            onDurationChange(durationSeconds);
        }
        
        // 更新播放状态
        if (typeof status.isPlaying === 'boolean') {
            setIsPlaying(status.isPlaying);
        }
        
        // 节流处理进度回调
        if (status.positionMillis && onProgress) {
            const now = Date.now();
            if (now - lastEmitRef.current < 1000) { // 1秒节流
                return;
            }
            lastEmitRef.current = now;
            
            const currentSeconds = Math.floor(status.positionMillis / 1000);
            onProgress(currentSeconds);
        }
    }, [onProgress, onDurationChange]);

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
        } catch {}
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
        } catch {}
    }, [transientShowControls]);

    // External seek control - 优化时间轴同步
    React.useEffect(() => {
        if (currentTimeSeconds == null) return;
        const v = videoRef.current;
        if (!v) return;
        
        // 清除之前的同步超时
        if (syncTimeoutRef.current) {
            clearTimeout(syncTimeoutRef.current);
            syncTimeoutRef.current = null;
        }
        
        // 设置正在跳转状态，防止进度回调干扰
        isSeekingRef.current = true;

        // 防抖处理，避免频繁跳转
        syncTimeoutRef.current = setTimeout(async () => {
            try {
                const targetTime = Math.max(0, Math.floor(currentTimeSeconds * 1000));
                await v.setPositionAsync(targetTime);
                lastSyncTimeRef.current = currentTimeSeconds;
            } catch (error) {
                console.warn('Video seek failed:', error);
            } finally {
                // 延迟重置跳转状态，确保视频稳定
                setTimeout(() => {
                    isSeekingRef.current = false;
                }, 100);
            }
        }, 50); // 50ms 防抖
        
        return () => {
            if (syncTimeoutRef.current) {
                clearTimeout(syncTimeoutRef.current);
                syncTimeoutRef.current = null;
            }
        };
    }, [currentTimeSeconds]);

    // 当外部 streamUrl 更新时，同步到当前源
    React.useEffect(() => {
        setCurrentSourceUrl(streamUrl);
    }, [streamUrl]);

    React.useEffect(() => {
        return () => {
            clearHideTimer();
            // 清理时间轴同步相关定时器
            if (syncTimeoutRef.current) {
                clearTimeout(syncTimeoutRef.current);
                syncTimeoutRef.current = null;
            }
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

    return (
        <>
            <View className="w-full relative ">
                <ViewShot ref={viewRef}>
                    <Video
                        ref={videoRef}
                        resizeMode={ResizeMode.COVER}
                        // source={{uri: currentSourceUrl}}
                        // source={require('@/assets/videos/3.mp4')}
                        source={{uri: 'https://vizzio.ai/v1/videos/polytron_video/sg_office1.mp4'}}
                        isMuted={!voice} // 根据 voice 状态控制静音
                        useNativeControls={false}
                        isLooping={true}
                        onPlaybackStatusUpdate={onPlaybackStatusUpdate}
                        onLoadStart={handleLoadStart}
                        onReadyForDisplay={handleReadyForDisplay}
                        onLoad={handleLoad}
                        onError={handleError}

                        style={styles.videoPreview}
                        videoStyle={{
                            width: sizes.videoWidth,
                            height: videoHeight,
                        }}
                    />
                    {/*<WebviewVideo ref={webrtcRef} backgroundColor="#000" height={videoHeight} />*/}
                </ViewShot>
            {showNowStr && (
                <Text
                    className="absolute top-5 right-6 Z-2 justify-center text-white text-xs font-bold font-['Roboto']   [text-shadow:_0px_1px_3px_rgb(0_0_0_/_0.25)]"
                    style={{
                        fontSize: sizes.videoTextSize,
                    }}>{nowStr}
                </Text>
            )}

                {/* 点击视频区域，显示控制条 5 秒 */}
                <TouchableOpacity
                    activeOpacity={1}
                    onPress={() => transientShowControls()}
                    style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, zIndex: 1 }}
                />

                {controlsVisible && (
                <TouchableOpacity activeOpacity={0.7} onPress={() => handleSeek(-10000)} className="w-6 h-6 absolute overflow-hidden left-[35%] top-[50%]" style={{
                    transform: [{translateX: '-50%'}, {translateY: '-50%'}],
                    width: scaleFont(24),
                    height: scaleFont(24),
                    zIndex: 3
                }}>
                    <L10Icon></L10Icon>
                </TouchableOpacity>)}
                {controlsVisible && (
                <TouchableOpacity activeOpacity={0.7} onPress={handleTogglePlay} className="w-10 h-10 absolute left-[50%] top-[50%]" style={{
                    transform: [{translateX: '-40%'}, {translateY: '-50%'}],
                    width: scaleFont(40),
                    height: scaleFont(40),
                    zIndex: 3
                }}>
                    {isPlaying ? <PauseIcon/> : <PlayIcon/>}
                </TouchableOpacity>)}
                {controlsVisible && (
                <TouchableOpacity activeOpacity={0.7} onPress={() => handleSeek(10000)} className="w-6 h-6 absolute overflow-hidden left-[65%] top-[50%]" style={{
                    transform: [{translateX: '-60%'}, {translateY: '-50%'}],
                    width: scaleFont(24),
                    height: scaleFont(24),
                    zIndex: 3
                }}>
                    <R10Icon></R10Icon>
                </TouchableOpacity>)}

                {
                    showHandleBtn ? <View className="absolute flex-row left-0 justify-between w-full" style={{
                        bottom: sizes.bottomBarBottom,
                        height: sizes.bottomBarHeight,
                        zIndex: 8,
                        paddingHorizontal: sizes.bottomBarPadding
                    }}>
                        <TouchableOpacity onPress={()=>{
                            setVoice(!voice)
                        }} style={{
                            width: sizes.iconWH,
                            height: sizes.iconWH
                        }}>
                            {
                                voice ? <VoiceaIcona width={sizes.iconWH} height={sizes.iconWH}/> : <VoiceaIcon width={sizes.iconWH} height={sizes.iconWH}/>
                            }

                        </TouchableOpacity>
                        <TouchableOpacity onPress={takeSnapshot} style={{
                            width: scaleFont(24),
                            height: scaleFont(20),
                        }}>
                            {
                                <CameraIcon></CameraIcon>
                            }

                        </TouchableOpacity>
                        <TouchableOpacity onPress={handleRoam} style={{
                            width: sizes.iconWH,
                            height: sizes.iconWH
                        }}>
                                <MoM2x width={sizes.iconWH} height={sizes.iconWH}/>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={handleFullscreen} style={{
                            width: sizes.iconWH,
                            height: sizes.iconWH
                        }}>
                            <FullScreenIcon width={sizes.iconWH} height={sizes.iconWH}/>
                        </TouchableOpacity>
                    </View> : null
                }
            </View>
            
            {/* 显示截图的区域 */}
            {
                snapshotUri ? <View className="absolute" style={{
                    width: scaleFont(84),
                    height: scaleFont(48),
                    top: scaleFont(54),
                    left: scaleFont(16)
                }}>
                    <Image className=" w-full h-full z-1 " size="none" source={snapshotUri}
                           alt="image"></Image>
                </View> : null
            }
        </>
    );
}
const styles = StyleSheet.create({
    videoPreview: {
        // width: '100%',
        width: scaleFont(208,4),
        height: scaleFont(221),
        opacity: 0.95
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
