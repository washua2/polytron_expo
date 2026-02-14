import React, { useRef, useState, useEffect, useCallback } from 'react';
import {
    View,
    StyleSheet,
    TouchableOpacity,
    Text,
    Dimensions,
    PanResponder,
    Animated,
    Alert,
    GestureResponderEvent,
    PanResponderGestureState,
} from 'react-native';
import { Video, AVPlaybackStatus } from 'expo-av';
import { debounce, throttle } from "@/utils/debounceThrottle";

const { width, height } = Dimensions.get('window');

interface VideoStatus extends AVPlaybackStatus {
    isLoaded?: boolean;
    positionMillis?: number;
    durationMillis?: number;
}

interface Rotation {
    x: number;
    y: number;
}

export default function PanoramicVideoPlayer() {
    const videoRef = useRef<Video>(null);
    const [status, setStatus] = useState<VideoStatus>({});
    const [isPlaying, setIsPlaying] = useState<boolean>(true);
    const [showControls, setShowControls] = useState<boolean>(true);
    const [rotation, setRotation] = useState<Rotation>({ x: 0, y: 0 });
    const [isVideoReady, setIsVideoReady] = useState<boolean>(false);

    // 防抖处理旋转更新
    const debouncedRotationUpdate = useCallback(
        debounce((newRotation: Rotation) => {
            setRotation(newRotation);
        }, 16), // 约60fps
        []
    );

    // 节流处理播放控制
    const throttledPlayPause = useCallback(
        throttle(async () => {
            try {
                if (!videoRef.current) return;

                if (isPlaying) {
                    await videoRef.current.pauseAsync();
                } else {
                    await videoRef.current.playAsync();
                }
                setIsPlaying(!isPlaying);
                setShowControls(true);
            } catch (error) {
                console.error('播放控制错误:', error);
                Alert.alert('错误', '无法控制播放状态');
            }
        }, 300),
        [isPlaying]
    );

    // 视频源 - 请替换为您的HLS H265 360度视频URL
    const videoSource = {
        uri: 'http://192.168.1.52:8888/demo/index.m3u8'
    };

    // 控制界面显示/隐藏定时器
    useEffect(() => {
        let timer: NodeJS.Timeout;
        if (showControls) {
            timer = setTimeout(() => {
                setShowControls(false);
            }, 3000);
        }
        return () => clearTimeout(timer);
    }, [showControls]);

    // 创建拖拽手势处理
    const panResponder = useRef(
        PanResponder.create({
            onStartShouldSetPanResponder: () => true,
            onMoveShouldSetPanResponder: () => true,
            onPanResponderGrant: () => {
                setShowControls(true);
            },
            onPanResponderMove: (
                _: GestureResponderEvent,
                gestureState: PanResponderGestureState
            ) => {
                const newRotation = {
                    y: rotation.y - gestureState.dx * 0.01,
                    x: Math.max(
                        -Math.PI / 2,
                        Math.min(Math.PI / 2, rotation.x - gestureState.dy * 0.01)
                    )
                };
                debouncedRotationUpdate(newRotation);
            },
            onPanResponderRelease: () => {
                setShowControls(true);
            },
        })
    ).current;

    // 切换播放/暂停
    const togglePlayPause = (): void => {
        throttledPlayPause();
    };

    // 处理视频加载状态
    const handleVideoLoad = (playbackStatus: AVPlaybackStatus): void => {
        const status = playbackStatus as VideoStatus;
        setStatus(status);
        if (status.isLoaded) {
            setIsVideoReady(true);
        }
    };

    // 处理播放错误
    const handlePlaybackError = (error: string): void => {
        console.error('播放错误:', error);
        Alert.alert('播放错误', '无法播放视频，请检查视频格式和网络连接');
    };

    // 跳转到指定时间
    const seekToTime = async (position: number): Promise<void> => {
        try {
            if (!videoRef.current) return;
            await videoRef.current.setPositionAsync(position);
            setShowControls(true);
        } catch (error) {
            console.error('跳转错误:', error);
        }
    };

    // 计算视频缩放和位移来模拟360度效果
    const getVideoTransform = (): object[] => {
        const scale = 3; // 放大视频来模拟360度效果
        const translateX = -rotation.y * 100;
        const translateY = rotation.x * 100;

        return [
            { scale },
            { translateX },
            { translateY },
        ];
    };

    // 格式化时间显示
    const formatTime = (millis: number): string => {
        const totalSeconds = Math.floor(millis / 1000);
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
    };

    // 进度条点击事件
    const handleProgressPress = (event: any): void => {
        if (!status.durationMillis) return;

        const { locationX } = event.nativeEvent;
        const progressWidth = width * 0.8;
        const progressPercentage = locationX / progressWidth;
        const newPosition = progressPercentage * status.durationMillis;

        seekToTime(newPosition);
    };

    return (
        <View style={styles.container}>
            {/* 视频播放器 */}
            <View style={styles.videoContainer} {...panResponder.panHandlers}>
                {!isVideoReady && (
                    <View style={styles.loadingContainer}>
                        <Text style={styles.loadingText}>加载360度视频中...</Text>
                    </View>
                )}

                <Video
                    ref={videoRef}
                    source={videoSource}
                    rate={1.0}
                    volume={1.0}
                    isMuted={false}
                    resizeMode="cover"
                    shouldPlay={isPlaying}
                    useNativeControls={false}
                    style={[
                        styles.video,
                        { transform: getVideoTransform() }
                    ]}
                    onPlaybackStatusUpdate={handleVideoLoad}
                    onError={handlePlaybackError}
                />

                {/* 中央指示器 */}
                <View style={styles.centerIndicator} />

                {/* 控制界面 */}
                {showControls && isVideoReady && (
                    <View style={styles.controlsOverlay}>
                        <TouchableOpacity
                            style={styles.controlButton}
                            onPress={togglePlayPause}
                        >
                            <Text style={styles.controlText}>{isPlaying ? '❚❚' : '▶'}</Text>
                        </TouchableOpacity>

                        <View style={styles.progressContainer}>
                            <TouchableOpacity
                                style={styles.progressBar}
                                onPress={handleProgressPress}
                                activeOpacity={1}
                            >
                                <View style={styles.progressBackground}>
                                    <View
                                        style={[
                                            styles.progressFill,
                                            {
                                                width: `${
                                                    (status.positionMillis || 0) /
                                                    (status.durationMillis || 1) *
                                                    100
                                                }%`
                                            }
                                        ]}
                                    />
                                </View>
                            </TouchableOpacity>

                            <Text style={styles.timeText}>
                                {formatTime(status.positionMillis || 0)} /{' '}
                                {formatTime(status.durationMillis || 0)}
                            </Text>
                        </View>
                    </View>
                )}

                {/* 手势提示 */}
                {!showControls && isVideoReady && (
                    <View style={styles.gestureHint}>
                        <Text style={styles.gestureHintText}>拖拽屏幕来旋转视角</Text>
                    </View>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    videoContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
        position: 'relative',
    },
    video: {
        width: width * 3,
        height: height * 3,
        position: 'absolute',
    },
    loadingContainer: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#000',
        zIndex: 10,
    },
    loadingText: {
        color: 'white',
        fontSize: 16,
    },
    controlsOverlay: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 20,
        alignItems: 'center',
        zIndex: 5,
    },
    controlButton: {
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 15,
    },
    controlText: {
        color: 'white',
        fontSize: 24,
    },
    progressContainer: {
        width: '100%',
        alignItems: 'center',
    },
    progressBar: {
        width: '90%',
        height: 40,
        justifyContent: 'center',
    },
    progressBackground: {
        width: '100%',
        height: 4,
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
        borderRadius: 2,
    },
    progressFill: {
        height: '100%',
        backgroundColor: '#ff5722',
        borderRadius: 2,
        position: 'absolute',
    },
    timeText: {
        color: 'white',
        fontSize: 12,
        marginTop: 5,
    },
    centerIndicator: {
        position: 'absolute',
        width: 20,
        height: 20,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: 'rgba(255, 255, 255, 0.5)',
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        zIndex: 2,
    },
    gestureHint: {
        position: 'absolute',
        top: 20,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        padding: 10,
        borderRadius: 5,
        zIndex: 3,
    },
    gestureHintText: {
        color: 'white',
        fontSize: 12,
    },
});