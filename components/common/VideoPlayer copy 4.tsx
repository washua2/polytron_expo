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
    enableTimelineSync?: boolean,
    onTimelineSync?: (seconds: number) => void,
    timelineSyncThreshold?: number,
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
    timelineSyncThreshold = 1,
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

    // ⭐ 新增：轻点判定用的 ref（仅用于显示控件，不拦截滑动）
    const tapRef = useRef<{x:number;y:number;t:number} | null>(null);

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
            if (!viewRef?.current?.capture) {
                console.log('ViewShot ref or capture method is not available');
                return;
            }
            const uri = await viewRef.current.capture();
            console.log('图片已保存到:', uri);
            if (uri) {
                setSnapshotUri(uri);
                setTimeout(()=>{ setSnapshotUri('') }, 2000);
                const asset = await MediaLibrary.createAssetAsync(uri);
                const album = await MediaLibrary.getAlbumAsync('expoGo');
                if (!album) {
                    await MediaLibrary.createAlbumAsync('expoGo', asset, false);
                } else {
                    await MediaLibrary.addAssetsToAlbumAsync(asset, 'expoGo');
                }
            }
        } catch (error) {
            console.log('保存图片失败：', error)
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

    // 预计算一些尺寸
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

    const handleToggleVoice = useCallback(() => {
        // 你原来的逻辑保留
    }, [onMuteChange]);

    const handleFullscreen = useCallback(() => {
        router.push('/camera/fullscreen');
    }, []);
    const handleRoam = useCallback(() => {}, []);
    const videoKey = `VideoBox:${currentSourceUrl}`;
    const { onLoad, onError } = useVideoLifecycle(videoRef as React.RefObject<Video>, { key: videoKey, autoPlay: false, retry: { maxAttempts: 3, backoffMs: 1000 } });

    const handleLoadStart = useCallback(() => { setIsLoading(true); }, []);
    const handleReadyForDisplay = useCallback(() => { setIsLoading(false); }, []);
    const handleLoad = useCallback(() => { onLoad?.(); setIsLoading(false); }, [onLoad]);
    const handleError = useCallback((e: any) => { onError?.(e); setIsLoading(false); }, [onError]);

    const lastEmitRef = useRef<number>(0);
     const handlePlay = () => {
        webrtcRef.current?.play();
    };
    
    const handlePause = () => {
        webrtcRef.current?.pause();
    };
    
    const handleToggle = () => {
        setIsPlaying(!isPlaying);
        webrtcRef.current?.togglePlay();
    };
    const onPlaybackStatusUpdate = useCallback((status: any) => {
        if (!status) return;
        if (status.durationMillis && onDurationChange) {
            const durationSeconds = Math.floor(status.durationMillis / 1000);
            onDurationChange(durationSeconds);
        }
        if (typeof status.isPlaying === 'boolean') {
            setIsPlaying(status.isPlaying);
        }
        if (status.positionMillis && onProgress) {
            const now = Date.now();
            if (now - lastEmitRef.current < 1000) return;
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
        if (syncTimeoutRef.current) {
            clearTimeout(syncTimeoutRef.current);
            syncTimeoutRef.current = null;
        }
        isSeekingRef.current = true;
        syncTimeoutRef.current = setTimeout(async () => {
            try {
                const targetTime = Math.max(0, Math.floor(currentTimeSeconds * 1000));
                await v.setPositionAsync(targetTime);
                lastSyncTimeRef.current = currentTimeSeconds;
            } catch (error) {
                console.warn('Video seek failed:', error);
            } finally {
                setTimeout(() => { isSeekingRef.current = false; }, 100);
            }
        }, 50);
        return () => {
            if (syncTimeoutRef.current) {
                clearTimeout(syncTimeoutRef.current);
                syncTimeoutRef.current = null;
            }
        };
    }, [currentTimeSeconds]);

    React.useEffect(() => {
        setCurrentSourceUrl(streamUrl);
    }, [streamUrl]);

    React.useEffect(() => {
        return () => {
            clearHideTimer();
            if (syncTimeoutRef.current) {
                clearTimeout(syncTimeoutRef.current);
                syncTimeoutRef.current = null;
            }
        };
    }, [clearHideTimer]);

    // 顶部时间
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
                    {/* 你原来的 expo-av Video 已注释，保持不变 */}
                    <WebviewVideo
                      ref={webrtcRef}
                      sourceUri={'https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/2minute-demo.mp4'}
                      backgroundColor="#000"
                      height={videoHeight}
                    />
                </ViewShot>

                {showNowStr && (
                    <Text
                        className="absolute top-5 right-6 Z-2 justify-center text-white text-xs font-bold font-['Roboto']   [text-shadow:_0px_1px_3px_rgb(0_0_0_/_0.25)]"
                        style={{ fontSize: sizes.videoTextSize }}
                    >
                        {nowStr}
                    </Text>
                )}

                {/* ⭐ 新增：轻点捕获层（只用于显示控件，不影响滑动） */}
                <View
                    style={StyleSheet.absoluteFillObject}
                    pointerEvents="box-none"
                    onTouchStartCapture={(e) => {
                        const { pageX, pageY } = e.nativeEvent;
                        tapRef.current = { x: pageX, y: pageY, t: Date.now() };
                    }}
                    onTouchEndCapture={(e) => {
                        if (!tapRef.current) return;
                        const { pageX, pageY } = e.nativeEvent;
                        const dx = Math.abs(pageX - tapRef.current.x);
                        const dy = Math.abs(pageY - tapRef.current.y);
                        const dt = Date.now() - tapRef.current.t;
                        // 轻点阈值：移动很小且时间很短
                        if (dx < 8 && dy < 8 && dt < 200) {
                            transientShowControls(); // 显示播放控件
                        }
                        tapRef.current = null;
                    }}
                />

                {/* 中间控制按钮（你原样保留） */}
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
                <TouchableOpacity activeOpacity={0.7} onPress={handleToggle} className="w-10 h-10 absolute left-[50%] top-[50%]" style={{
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

                {showHandleBtn ? (
                  <View className="absolute flex-row left-0 justify-between w-full" style={{
                      bottom: sizes.bottomBarBottom,
                      height: sizes.bottomBarHeight,
                      zIndex: 8,
                      paddingHorizontal: sizes.bottomBarPadding
                  }}>
                      <TouchableOpacity onPress={()=>{ setVoice(!voice) }} style={{ width: sizes.iconWH, height: sizes.iconWH }}>
                          {voice ? <VoiceaIcona width={sizes.iconWH} height={sizes.iconWH}/> : <VoiceaIcon width={sizes.iconWH} height={sizes.iconWH}/>}
                      </TouchableOpacity>
                      <TouchableOpacity onPress={takeSnapshot} style={{ width: scaleFont(24), height: scaleFont(20) }}>
                          <CameraIcon />
                      </TouchableOpacity>
                      <TouchableOpacity onPress={handleRoam} style={{ width: sizes.iconWH, height: sizes.iconWH }}>
                          <MoM2x width={sizes.iconWH} height={sizes.iconWH}/>
                      </TouchableOpacity>
                      <TouchableOpacity onPress={handleFullscreen} style={{ width: sizes.iconWH, height: sizes.iconWH }}>
                          <FullScreenIcon width={sizes.iconWH} height={sizes.iconWH}/>
                      </TouchableOpacity>
                  </View>
                ) : null}
            </View>

            {/* 截图缩略图 */}
            {snapshotUri ? (
                <View className="absolute" style={{
                    width: scaleFont(84),
                    height: scaleFont(48),
                    top: scaleFont(54),
                    left: scaleFont(16)
                }}>
                    <Image className=" w-full h-full z-1 " size="none" source={snapshotUri} alt="image" />
                </View>
            ) : null}
        </>
    );
}
const styles = StyleSheet.create({
    videoPreview: {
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
