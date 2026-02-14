import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ScrollView, Platform,
    FlatList
} from 'react-native';

import { Image } from "@/components/ui/image";
import { scaleFont } from "@/styles/common";
import { router } from "expo-router";
import { SvgXml } from "react-native-svg";
import { Drawer, DrawerBackdrop, DrawerBody, DrawerContent, DrawerFooter } from "@/components/ui/drawer";
import { Box } from "@/components/ui/box";
import SelectIcon from "@/assets/images/common/SelectIcon";
import NoSelectIcon from "@/assets/images/common/NoSelectIcon";
import StatusIcon1 from "@/assets/images/status/1";
import StatusIcon2 from "@/assets/images/status/2";
import StatusIcon3 from "@/assets/images/status/3";
import StatusIcon4 from "@/assets/images/status/4";
import StatusIcon5 from "@/assets/images/status/5";
import L10Icon from "@/assets/images/status/l10Icon";
import PlayIcon from "@/assets/images/status/playIcon";
import R10Icon from "@/assets/images/status/r10Icon";
import CustomNavBar from "@/components/common/NavBar";
import { ResizeMode, Video } from "expo-av";
import PauseIcon from "@/assets/images/common/Pasueicon.svg";
import { throttle } from "@/utils/debounceThrottle";
import { Slider, SliderFilledTrack, SliderThumb, SliderTrack } from "@/components/ui/slider";
import { LinearGradient } from 'expo-linear-gradient';

export default function ElementEventPlayback() {

    const [showShareDrawer, setShowShareDrawer] = useState(false);

    // download del
    const [handleType, setHandleType] = useState('')
    const [showFilterDrawer, setShowFilterDrawer] = useState(false)
    const [currentType, setCurrentType] = useState<string | number>('')
    const [screenshot, setScreenshot] = useState<any>('')

    const filterList: Array<{
        name: string,
        icon: any,
        img: any
    }> = [
            {
                name: 'Fall Detection',
                icon: <StatusIcon1 />,
                img: require('@/assets/images/temp/img_5.png')
            },
            {
                name: 'Crowd Detection',
                icon: <StatusIcon2 />,
                img: require('@/assets/images/temp/img_3.png')
            },
            {
                name: 'Facial Detection',
                icon: <StatusIcon3 />,
                img: require('@/assets/images/temp/img_4.png')
            },
            {
                name: 'Smoke Detection',
                icon: <StatusIcon4 />,
                img: require('@/assets/images/temp/img_6.png')
            },
            {
                name: 'Line Crossing',
                icon: <StatusIcon5 />,
                img: require('@/assets/images/temp/img_3.png')
            },
        ]

    const [isPaused, setIsPaused] = useState(false);
    // 控件显隐
    const [showControls, setShowControls] = useState(true);
    const controlsHideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    // 节流播放/暂停处理
    const throttledTogglePause = useMemo(
        () => throttle(() => {
            setIsPaused(prev => !prev);
        }, 300),
        []
    );
    const togglePause = useCallback(() => {
        throttledTogglePause();
    }, [throttledTogglePause]);
    // 视频进度与时长（毫秒）
    const videoRef = useRef<Video | null>(null);
    const [videoDurationMs, setVideoDurationMs] = useState(0);
    const [videoPositionMs, setVideoPositionMs] = useState(0);
    const [isSeeking, setIsSeeking] = useState(false);
    const scheduleHideControls = useCallback(() => {
        if (controlsHideTimerRef.current) {
            clearTimeout(controlsHideTimerRef.current);
            controlsHideTimerRef.current = null;
        }
        controlsHideTimerRef.current = setTimeout(() => {
            setShowControls(false);
            controlsHideTimerRef.current = null;
        }, 2000);
    }, []);
    // 拖拽进度条（0-100）时的处理
    const handleSliderChange = useCallback((percent: number) => {
        setIsSeeking(true);
        if (videoDurationMs > 0) {
            const nextPos = Math.max(0, Math.min(100, percent)) / 100 * videoDurationMs;
            setVideoPositionMs(nextPos);
        }
    }, [videoDurationMs]);

    const handleSliderChangeEnd = useCallback(async (percent: number) => {
        try {
            if (videoRef.current && videoDurationMs > 0) {
                const targetMs = Math.max(0, Math.min(100, percent)) / 100 * videoDurationMs;
                await videoRef.current.setPositionAsync(targetMs);
            }
        } finally {
            setIsSeeking(false);
        }
    }, [videoDurationMs]);
    // 视频数据数组
    const videoData = [
        {
            id: 1,
            thumbnail: require('@/assets/videos/img.png'),
            duration: '00:06',
            timestamp: '15:21',
            date: '08/08',
            title: 'Front Door Camera'
        },
        {
            id: 2,
            thumbnail: require('@/assets/videos/img_1.png'),
            duration: '00:12',
            timestamp: '14:35',
            date: '08/08',
            title: 'Backyard View'
        },
        {
            id: 3,
            thumbnail: require('@/assets/videos/img_2.png'),
            duration: '00:08',
            timestamp: '13:42',
            date: '08/08',
            title: 'Living Room'
        },
        {
            id: 4,
            thumbnail: require('@/assets/videos/img_1.png'),
            duration: '00:15',
            timestamp: '12:18',
            date: '08/08',
            title: 'Kitchen Area'
        },
        {
            id: 5,
            thumbnail: require('@/assets/videos/img_2.png'),
            duration: '00:22',
            timestamp: '11:55',
            date: '08/08',
            title: 'Garage Entrance'
        },
        {
            id: 6,
            thumbnail: require('@/assets/videos/img.png'),
            duration: '00:09',
            timestamp: '10:33',
            date: '08/08',
            title: 'Side Yard'
        },
        {
            id: 7,
            thumbnail: require('@/assets/videos/img_2.png'),
            duration: '00:18',
            timestamp: '09:47',
            date: '08/08',
            title: 'Driveway'
        },
        {
            id: 8,
            thumbnail: require('@/assets/videos/img_1.png'),
            duration: '00:14',
            timestamp: '08:21',
            date: '08/08',
            title: 'Front Porch'
        },
        {
            id: 9,
            thumbnail: require('@/assets/videos/img_2.png'),
            duration: '00:11',
            timestamp: '07:15',
            date: '08/08',
            title: 'Garden View'
        }
    ]

    // 播放/暂停时控制控件显隐：播放时2秒后隐藏，暂停时保持显示
    useEffect(() => {
        if (isPaused) {
            if (controlsHideTimerRef.current) {
                clearTimeout(controlsHideTimerRef.current);
                controlsHideTimerRef.current = null;
            }
            setShowControls(true);
        } else {
            setShowControls(true);
            scheduleHideControls();
        }
        return () => {
            if (controlsHideTimerRef.current) {
                clearTimeout(controlsHideTimerRef.current);
                controlsHideTimerRef.current = null;
            }
        };
    }, [isPaused, scheduleHideControls]);
    // 显示控件并在2秒后隐藏

    const handleVideoPress = useCallback(() => {
        setShowControls(true);
        scheduleHideControls();
    }, [scheduleHideControls]);
    // 监听视频播放状态，更新进度/时长
    const handlePlaybackStatusUpdate = useCallback((status: any) => {
        if (!status?.isLoaded) return;
        // 避免拖拽中被覆盖
        if (!isSeeking) {
            if (typeof status.durationMillis === 'number') {
                setVideoDurationMs(status.durationMillis);
            }
            if (typeof status.positionMillis === 'number') {
                setVideoPositionMs(status.positionMillis);
            }
        }
        // 播放完成时，自动暂停
        if (status.didJustFinish) {
            setIsPaused(true);
        }
    }, [isSeeking]);
    const handleConfirm = () => {
        setShowShareDrawer(false)
        if (handleType === 'download') {

        } else {

        }
    }
    const handleCancel = () => {
        setShowShareDrawer(false)
    }
    const showPopup = (type: string) => {
        setHandleType(type)
        setShowShareDrawer(true)
    }
    const handleScreenshot = () => {
        setScreenshot(require('@/assets/videos/img.png'))

        setTimeout(() => {
            setScreenshot('')
        }, 3000)
    }

    return (
        <>
            <View className="bg-white h-full">
                <CustomNavBar
                    centerConfig={{
                        type: 'title',
                        title: 'Video Details',
                    }}
                    backgroundColor="#fff"
                    titleStyle={{ color: '#000' }}

                    leftConfig={{
                        show: true
                    }}
                    showBorder={false}
                    borderColor="#374151"
                />
                <TouchableOpacity activeOpacity={1} onPress={handleVideoPress} className=" w-full z-1 relative  " style={{
                    height: scaleFont(221),
                }}>
                    <Video
                        className=" w-full h-full z-1 "
                        source={require('@/assets/videos/c.mp4')}
                        resizeMode={ResizeMode.COVER}
                        isLooping
                        shouldPlay={!isPaused}
                        style={{
                            width: scaleFont(208, 5),
                            height: scaleFont(218),
                            opacity: 0.9
                        }}
                        useNativeControls={false}
                        ref={(r) => { videoRef.current = r; }}
                        onPlaybackStatusUpdate={handlePlaybackStatusUpdate}
                    />
                    <Text
                        className=" absolute right-4 top-4 justify-center text-white text-xs font-bold font-['Roboto']  tracking-tight [text-shadow:_0px_1px_3px_rgb(0_0_0_/_0.25)]"
                        style={{
                            fontSize: scaleFont(11),
                            letterSpacing: 0.05,
                        }}>2025/08/05
                        11:39 :43
                    </Text>

                    {
                        screenshot ? <View className="absolute" style={{
                            width: scaleFont(84),
                            height: scaleFont(48),
                            top: scaleFont(54),
                            left: scaleFont(16)
                        }}>
                            <Image className=" w-full h-full z-1 " size="none" source={screenshot}
                                alt="image"></Image>
                        </View> : null
                    }


                    <View className="h-5 absolute bottom-4 left-4 flex-row items-center " style={{
                        bottom: scaleFont(14),
                        zIndex:8
                    }}>
                        <Text
                            className="justify-center text-white text-xs font-normal font-['Roboto'] leading-tight tracking-tight"
                            style={{
                                fontSize: scaleFont(12),
                            }}>01:56
                        </Text>
                        <Text
                            className="justify-center text-white text-xs font-bold font-['Urbanist'] leading-tight tracking-tight"
                            style={{
                                marginLeft: scaleFont(5),
                                marginRight: scaleFont(5),
                                fontSize: scaleFont(12),
                            }}>/
                        </Text>
                        <Text
                            className="justify-center text-white text-xs font-normal font-['Roboto'] leading-tight tracking-tight"
                            style={{
                                fontSize: scaleFont(12),
                            }}>02:30
                        </Text>
                    </View>
                    {/*<View className="w-6 h-6 absolute overflow-hidden left-[35%] top-[50%]" style={{*/}
                    {/*    transform: [{translateX: '-50%'}, {translateY: '-50%'}],*/}
                    {/*    width: scaleFont(24),*/}
                    {/*    height: scaleFont(24)*/}
                    {/*}}>*/}
                    {/*    <L10Icon></L10Icon>*/}
                    {/*</View>*/}
                    {showControls ? (
                        <View className=" absolute left-0 top-0 w-full h-full items-center justify-center z-10">
                            <View className="flex-row items-center justify-center" style={{ gap: scaleFont(16) }}>
                                <TouchableOpacity onPress={togglePause}
                                    style={{ width: scaleFont(40), height: scaleFont(40) }}>
                                    {isPaused ? <PlayIcon /> : <PauseIcon />}
                                </TouchableOpacity>
                            </View>
                        </View>
                    ) : null}
                    {/*<View className="w-6 h-6 absolute overflow-hidden left-[65%] top-[50%]" style={{*/}
                    {/*    transform: [{translateX: '-60%'}, {translateY: '-50%'}],*/}
                    {/*    width: scaleFont(24),*/}
                    {/*    height: scaleFont(24)*/}
                    {/*}}>*/}
                    {/*    <R10Icon></R10Icon>*/}
                    {/*</View>*/}
                    {showControls ? (
                        <View className="absolute items-center justify-center w-full" style={{
                            bottom: scaleFont(46),
                        }}>
                            <Slider
                                value={videoDurationMs > 0 ? (videoPositionMs / videoDurationMs) * 100 : 0}
                                size="md"
                                orientation="horizontal"
                                isDisabled={false}
                                isReversed={false}
                                className="w-[90%]  left-0 right-0"
                                sliderTrackHeight={scaleFont(4)}
                                onChange={handleSliderChange}
                                onChangeEnd={handleSliderChangeEnd}
                            >
                                <SliderTrack style={{
                                    backgroundColor: 'rgba(255,255,255,0.3)'
                                }}>
                                    <SliderFilledTrack style={{
                                        backgroundColor: '#1e68fe'
                                    }} />
                                </SliderTrack>
                                <SliderThumb style={{
                                    backgroundColor: '#fff',
                                }} />
                            </Slider>
                        </View>
                    ) : null}
                        
                        <View className="absolute  right-4 bottom-4 flex-row items-center gap-4 h-6" style={{
                            bottom: scaleFont(14),
                            zIndex: 8,
                            gap: scaleFont(16),
                            height: scaleFont(24)
                        }}>
                            <TouchableOpacity onPress={() => handleScreenshot()} className="w-4 h=4 " style={{
                                width: scaleFont(16),
                                height: scaleFont(16)
                            }}>
                                <SvgXml xml='<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M14.1087 11.496L12.4182 11.4964V4.53936C12.4182 3.83415 11.8637 3.26247 11.1796 3.26247H10.7618C10.7495 3.2617 10.7372 3.26119 10.7247 3.26119L6.1366 3.26247H4.55606V3.26291L4.44434 3.26295V2.0313H4.442L4.44185 1.50848C4.44178 1.16612 4.17251 0.888615 3.84039 0.888672C3.50829 0.888748 3.23911 1.16634 3.23917 1.50873L3.23931 2.0313H3.23917V3.26329L1.54849 3.26376C1.21639 3.26383 0.947211 3.54143 0.947266 3.88382C0.947339 4.22618 1.21661 4.50368 1.54873 4.50362L3.23917 4.50315L3.23917 11.4602C3.23917 12.1654 3.7937 12.7371 4.47776 12.7371H4.89557C4.90786 12.7379 4.92022 12.7384 4.93271 12.7384L9.5208 12.7371H11.1013V12.7367L11.2131 12.7366V13.9683H11.2154L11.2156 14.4911C11.2156 14.8335 11.4849 15.1109 11.817 15.1109C12.1491 15.1108 12.4183 14.8332 12.4182 14.4908L12.4181 13.9683H12.4182V12.7363L14.1089 12.7358C14.441 12.7357 14.7102 12.4581 14.7101 12.1158C14.7101 11.7734 14.4408 11.4959 14.1087 11.496ZM9.51853 11.4972H5.08373C4.75962 11.4972 4.44436 11.1697 4.44436 10.8355V4.50279L6.13891 4.50232H10.5737C10.8978 4.50232 11.2131 4.8299 11.2131 5.16403V11.4968L9.51853 11.4972Z" fill="white" stroke="#FFF7F7" stroke-width="0.2"/>
</svg>
' width="100%" height="100%" />
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => showPopup('download')} className="w-4 h=4" style={{
                                width: scaleFont(16),
                                height: scaleFont(16)
                            }}>
                                <SvgXml xml='<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M13.6885 13.7608C13.8771 13.7608 14.058 13.8366 14.1913 13.9717C14.3247 14.1067 14.3996 14.2898 14.3996 14.4808C14.3996 14.6717 14.3247 14.8549 14.1913 14.9899C14.058 15.1249 13.8771 15.2008 13.6885 15.2008H2.31072C2.12212 15.2008 1.94125 15.1249 1.80789 14.9899C1.67453 14.8549 1.59961 14.6717 1.59961 14.4808C1.59961 14.2898 1.67453 14.1067 1.80789 13.9717C1.94125 13.8366 2.12212 13.7608 2.31072 13.7608H13.6885ZM7.99961 0.800781C8.18821 0.800781 8.36908 0.876638 8.50244 1.01166C8.6358 1.14669 8.71072 1.32983 8.71072 1.52078V9.29462L11.5694 6.40094C11.6926 6.27595 11.8569 6.20116 12.031 6.19081C12.2051 6.18045 12.3769 6.23525 12.5137 6.34478L12.5756 6.40094C12.6989 6.52566 12.7726 6.69185 12.7828 6.86798C12.7931 7.04411 12.7391 7.2179 12.6311 7.35638L12.5756 7.41902L8.55285 11.4921C8.42968 11.6169 8.26553 11.6915 8.09158 11.7019C7.91763 11.7122 7.74598 11.6575 7.60921 11.5482L7.54734 11.4921L3.52459 7.41902C3.39601 7.2892 3.32135 7.1145 3.31592 6.93074C3.31048 6.74697 3.37468 6.56806 3.49536 6.43069C3.61603 6.29331 3.78403 6.20788 3.96493 6.19191C4.14582 6.17594 4.32589 6.23063 4.46823 6.34478L4.5301 6.40094L7.2885 9.19382V1.52078C7.2885 1.32983 7.36342 1.14669 7.49678 1.01166C7.63014 0.876638 7.81101 0.800781 7.99961 0.800781Z" fill="white"/>
</svg>
' width="100%" height="100%" />
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => showPopup('del')} className="w-4 h=4" style={{
                                width: scaleFont(16),
                                height: scaleFont(16)
                            }}>
                                <SvgXml xml='<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M4.55114 12.9278V12.7441C4.54545 12.8052 4.54545 12.8667 4.55114 12.9278Z" fill="white"/>
<path d="M11.583 5.99805C11.3538 5.99805 11.168 6.17875 11.168 6.40163V12.8684C11.168 13.0467 11.0194 13.1913 10.836 13.1913H5.16013C4.97676 13.1913 4.82811 13.0467 4.82811 12.8684V6.40163C4.82811 6.17874 4.64228 5.99805 4.41308 5.99805C4.18386 5.99805 3.99805 6.17875 3.99805 6.40163V13.0456C3.99805 13.5716 4.43656 13.998 4.97752 13.998H11.0186C11.5595 13.998 11.998 13.5716 11.998 13.0456V6.40163C11.998 6.17875 11.8122 5.99805 11.583 5.99805Z" fill="white" stroke="white" stroke-width="0.3"/>
<path d="M6.18764 6.57942V11.5739C6.18764 11.8081 6.38255 11.998 6.62301 11.998C6.86344 11.998 7.05839 11.8081 7.05839 11.5739V6.57942C7.05839 6.34515 6.86344 6.15521 6.62301 6.15521C6.38254 6.15521 6.18764 6.34515 6.18764 6.57942ZM13.5627 3.86453H2.43342C2.19296 3.86453 1.99805 4.05446 1.99805 4.28873C1.99805 4.52301 2.19296 4.71293 2.43342 4.71293H13.5627C13.8031 4.71293 13.998 4.52301 13.998 4.28873C13.998 4.05446 13.8031 3.86453 13.5627 3.86453ZM10.561 1.99805H5.43507C5.19461 1.99805 4.9997 2.18798 4.9997 2.42224C4.9997 2.65652 5.19461 2.84644 5.43507 2.84644H10.561C10.8014 2.84644 10.9964 2.65652 10.9964 2.42224C10.9964 2.18798 10.8015 1.99805 10.561 1.99805ZM8.83285 6.57942V11.5739C8.83285 11.8081 9.02777 11.998 9.26822 11.998C9.50866 11.998 9.7036 11.8081 9.7036 11.5739V6.57942C9.7036 6.34515 9.50866 6.15521 9.26822 6.15521C9.02777 6.15521 8.83285 6.34515 8.83285 6.57942Z" fill="white" stroke="white" stroke-width="0.3"/>
</svg>
' width="100%" height="100%" />
                            </TouchableOpacity>
                            <View className="w-4 h=4" style={{
                                width: scaleFont(16),
                                height: scaleFont(16)
                            }}>
                                <SvgXml xml='<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M6.89588 12.8217H4.06407L7.1762 9.71314C7.23093 9.65844 7.27434 9.5935 7.30394 9.52204C7.33355 9.45058 7.34877 9.37399 7.34874 9.29665C7.34872 9.21932 7.33344 9.14274 7.30379 9.0713C7.27413 8.99986 7.23068 8.93495 7.17591 8.88029C7.12115 8.82562 7.05614 8.78226 6.98459 8.75269C6.91305 8.72312 6.83638 8.70791 6.75895 8.70794C6.68152 8.70796 6.60486 8.72322 6.53334 8.75284C6.46182 8.78246 6.39683 8.82587 6.3421 8.88057L3.17963 12.0371V9.23257C3.17963 9.07632 3.11749 8.92647 3.00688 8.81598C2.89627 8.7055 2.74625 8.64343 2.58982 8.64343C2.43339 8.64343 2.28337 8.7055 2.17275 8.81598C2.06214 8.92647 2 9.07632 2 9.23257V13.4114C2 13.7366 2.26373 14 2.58982 14H6.89359C7.05002 14.0002 7.20013 13.9384 7.31091 13.828C7.42168 13.7177 7.48404 13.568 7.48427 13.4117C7.48449 13.2555 7.42257 13.1055 7.31212 12.9949C7.20167 12.8842 7.05174 12.8219 6.89531 12.8217H6.89588ZM13.4119 2.00114H9.10812C8.95169 2.00114 8.80167 2.06321 8.69106 2.1737C8.58045 2.28419 8.5183 2.43404 8.5183 2.59029C8.5183 2.74654 8.58045 2.89639 8.69106 3.00687C8.80167 3.11736 8.95169 3.17943 9.10812 3.17943H11.9388L8.82608 6.28686C8.77132 6.34156 8.72787 6.40651 8.69823 6.47798C8.66859 6.54946 8.65334 6.62606 8.65334 6.70343C8.65334 6.78079 8.66859 6.8574 8.69823 6.92888C8.72787 7.00035 8.77132 7.0653 8.82608 7.12C8.88085 7.17471 8.94587 7.2181 9.01743 7.24771C9.08899 7.27731 9.16568 7.29255 9.24313 7.29255C9.32059 7.29255 9.39728 7.27731 9.46884 7.24771C9.54039 7.2181 9.60541 7.17471 9.66018 7.12L12.8204 3.96286V6.76686C12.8204 6.92311 12.8825 7.07296 12.9931 7.18344C13.1037 7.29393 13.2538 7.356 13.4102 7.356C13.5666 7.356 13.7166 7.29393 13.8272 7.18344C13.9379 7.07296 14 6.92311 14 6.76686V2.58857C14.0002 2.51126 13.9852 2.43467 13.9557 2.3632C13.9262 2.29173 13.8828 2.22678 13.8281 2.17209C13.7734 2.1174 13.7084 2.07404 13.6369 2.04451C13.5654 2.01498 13.4887 1.99985 13.4113 2L13.4119 2.00114Z" fill="white" stroke="white" stroke-width="0.2"/>
</svg>
' width="100%" height="100%" />
                            </View>
                        </View>
                    <LinearGradient className="absolute"
                            colors={['rgba(0,0,0,0.7)', 'rgba(0,0,0,0)']}  // 从深到浅（下到上）
                            start={{ x: 0.5, y: 1 }}   // 渐变起点在底部中间
                            end={{ x: 0.5, y: 0 }}     // 渐变终点在顶部中间  // 控制渐变终点
                            style={{
                                zIndex: 6,
                                width: scaleFont(375),
                                height: scaleFont(32),
                                right: scaleFont(0),
                                bottom: scaleFont(32),
                            }}>
                        </LinearGradient>

                </TouchableOpacity>


                <Box className="p-5">
                    <Text
                        className="justify-center text-slate-500 font-bold font-['Roboto']" style={{
                            marginBottom: scaleFont(16)
                        }}>08/08 | Today
                    </Text>

                    <View className="flex-row flex-wrap w-full" style={{
                        gap: '1.3%'
                    }}>
                        {
                            videoData.map((item, index) => {
                                return (
                                    <TouchableOpacity
                                        className="min-w-[28%] max-w-[32%]" key={index}
                                        style={{
                                            width: '33%',
                                            marginBottom: scaleFont(8),
                                        }}>
                                        <View className="w-full " style={{
                                            height: scaleFont(68),
                                            borderRadius: scaleFont(10),
                                            overflow: 'hidden',
                                        }}>


                                            <Image className="w-full h-full"
                                                source={item.thumbnail}
                                                alt={item.title}></Image>

                                            <View
                                                className="absolute bottom-2 left-3 flex-row items-center gap-1">
                                                <View style={{
                                                    width: scaleFont(12),
                                                    height: scaleFont(12)
                                                }}>
                                                    <PlayIcon />
                                                </View>
                                                <Text
                                                    className="  justify-center text-white text-[10px] font-normal font-['Roboto']  ">00:06
                                                </Text>
                                            </View>
                                        </View>
                                        <Text
                                            className="justify-center text-slate-500  font-normal font-['Roboto'] mt-1"
                                            style={{
                                                fontSize: scaleFont(12)
                                            }}>15:21
                                        </Text>
                                    </TouchableOpacity>
                                )
                            })
                        }
                    </View>
                </Box>


            </View>
            <Drawer
                isOpen={showShareDrawer}
                size="none"
                anchor="bottom"
                isKeyboardDismissable={true}
                onClose={() => {
                    setShowShareDrawer(false);
                }}
            >
                <DrawerBackdrop className="" />
                <DrawerContent className="rounded-t-lg pt-0 " style={{
                    borderTopLeftRadius: 24,
                    borderTopRightRadius: 24,
                }}>
                    <DrawerBody className="px-0  bg-white pt-0 pb-0">
                        <View className="items-center justify-center">
                            <Box data-layer="Divider" className="Divider w-10 h-1.5 bg-gray-200 rounded-full "></Box>

                            <Text
                                className="text-center justify-center text-gray-900 text-base  font-['Roboto'] font-bold mt-5">
                                {handleType == 'del' ? 'Delete' : 'Download'}
                            </Text>

                            <Text
                                className="text-center justify-start text-gray-900 text-sm font-normal font-['Roboto']  "
                                style={{
                                    fontSize: scaleFont(14),
                                    lineHeight: scaleFont(21),
                                    marginTop: scaleFont(24),
                                }}>
                                {handleType == 'del' ? 'This video contains 5 events. Do you want to continue deleting it?' : 'This video contains 5 events. Do you want to continue downloading it?'}
                            </Text>

                            <View className="flex w-full flex-row items-center justify-between gap-2 mt-8 ">
                                <TouchableOpacity onPress={handleCancel}
                                    className="w-36 h-11 relative bg-slate-100 rounded-[48px]  items-center justify-center"
                                    style={{
                                        width: scaleFont(36, 4),
                                        height: scaleFont(11, 4)
                                    }}>
                                    <Text
                                        className="justify-center text-gray-900 text-base font-bold font-['Roboto'] leading-tight">
                                        Cancel
                                    </Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    className="w-36 h-11 relative bg-gray-900 rounded-[48px] items-center justify-center"
                                    style={{
                                        width: scaleFont(36, 4),
                                        height: scaleFont(11, 4)
                                    }}
                                    onPress={handleConfirm}>
                                    <Text
                                        className="text-center justify-center text-base-primary-foreground text-white font-bold font-['Roboto']">
                                        {handleType == 'del' ? 'Delete' : 'Download'}
                                    </Text>
                                </TouchableOpacity>
                            </View>

                        </View>
                    </DrawerBody>
                </DrawerContent>
            </Drawer>
            <Drawer
                isOpen={showFilterDrawer}
                size="none"
                anchor="bottom"
                isKeyboardDismissable={true}
                onClose={() => {
                    setShowFilterDrawer(false);
                }}
            >
                <DrawerBackdrop className="" />
                <DrawerContent className="rounded-t-lg pt-0 py-0 " style={{
                    borderTopLeftRadius: scaleFont(10),
                    borderTopRightRadius: scaleFont(10),
                }}>
                    <DrawerBody className="px-0  bg-white pt-0 pb-0">
                        <View className="items-center justify-center">
                            <Box data-layer="Divider" className="Divider w-10 h-1.5 bg-gray-200 rounded-full "></Box>

                            <Text
                                className="text-center justify-center text-gray-900 text-base  font-['Roboto'] font-bold mt-5">
                                filter
                            </Text>


                            <View className="w-full" style={{
                                marginTop: scaleFont(24),
                            }}>
                                {
                                    filterList.map((item, index) => (
                                        <View key={index}
                                            className="w-full h-14  rounded-xl flex-row items-center justify-between"
                                            style={{
                                                padding: scaleFont(14),
                                                marginBottom: scaleFont(10),
                                                backgroundColor: index === currentType ? '#f9fafb' : '#fff'
                                            }}>

                                            <View className="flex-row items-center justify-start " style={{
                                                gap: scaleFont(24)
                                            }}>

                                                <View style={{
                                                    width: scaleFont(36),
                                                    height: scaleFont(36)
                                                }}>
                                                    {item.icon}

                                                </View>
                                                <Text
                                                    className="justify-start text-gray-900 text-sm font-bold font-['Roboto'] leading-tight">
                                                    {item.name}
                                                </Text>
                                            </View>

                                            <TouchableOpacity onPress={() => setCurrentType(index)} className="w-5 h-5"
                                                style={{
                                                    width: scaleFont(18),
                                                    height: scaleFont(18)
                                                }}>
                                                {index === currentType ? <SelectIcon /> : <NoSelectIcon />}
                                            </TouchableOpacity>
                                        </View>
                                    ))
                                }

                            </View>


                            <View className="flex w-full flex-row items-center justify-center gap-2 mt-8 ">
                                <TouchableOpacity onPress={() => setShowFilterDrawer(false)}
                                    className="w-[90%] h-14 p-2 bg-slate-100 rounded-[32px] inline-flex justify-center items-center gap-2.5">
                                    <Text
                                        className="text-center justify-start text-gray-900 text-base font-bold font-['Roboto'] leading-snug"
                                        style={{
                                            fontSize: scaleFont(16)
                                        }}>Cancel
                                    </Text>
                                </TouchableOpacity>

                            </View>

                        </View>
                    </DrawerBody>
                </DrawerContent>
            </Drawer>
        </>
    );
}