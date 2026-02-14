import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    FlatList, SafeAreaView, Platform, TextInput
} from 'react-native';
import { debounce, throttle } from '@/utils/debounceThrottle';
import {
    Slider,
    SliderTrack,
    SliderFilledTrack,
    SliderThumb,
} from '@/components/ui/slider';
import { Image } from "@/components/ui/image";
import { scaleFont } from "@/styles/common";
import WhiteLeftArrow from "@/assets/icons/WhiteLeftArrow";
import { router } from "expo-router";
import { Drawer, DrawerBackdrop, DrawerBody, DrawerContent } from "@/components/ui/drawer";
import { Box } from "@/components/ui/box";
import SelectIcon from "@/assets/images/common/SelectIcon";
import NoSelectIcon from "@/assets/images/common/NoSelectIcon";
import StatusIcon1 from "@/assets/images/status/1";
import StatusIcon2 from "@/assets/images/status/2";
import StatusIcon3 from "@/assets/images/status/3";
import StatusIcon4 from "@/assets/images/status/4";
import StatusIcon5 from "@/assets/images/status/5";
import StatusIcon1a from "@/assets/images/status/Icon1a.svg";
import StatusIcon2a from "@/assets/images/status/Icon2a.svg";
import StatusIcon3a from "@/assets/images/status/Icon3a.svg";
import StatusIcon4a from "@/assets/images/status/Icon4a.svg";
import StatusIcon5a from "@/assets/images/status/Icon5a.svg";
import UpArrowIcon from "@/assets/svg/EventPlayBack/UpArrowIcon.svg";
import DownArrowIcon from "@/assets/svg/EventPlayBack/DownArrowIcon.svg";
import MicIcon from "@/assets/svg/EventPlayBack/MicIcon.svg";
import ClearIcon from "@/assets/svg/EventPlayBack/ClearIcon.svg";
import ClearIcon2 from "@/assets/svg/EventPlayBack/ClearIcon2.svg";
import FilterIcon from "@/assets/svg/EventPlayBack/FilterIcon.svg";
import L10Icon from "@/assets/images/status/l10Icon";
import PlayIcon from "@/assets/images/status/playIcon";
import PauseIcon from "@/assets/images/common/Pasueicon.svg";
import R10Icon from "@/assets/images/status/r10Icon";
import SearchIcon from "@/assets/images/common/SearchIcon.svg";
import CloseIcon2 from "@/assets/images/common/CloseIcon2.svg";
import DateTimePickerModal from "@/components/common/DateTimePickerModal";
import Constants from "expo-constants";
import DelIcon from "@/assets/images/playBack/DelIcon.svg";
import DownIcon from "@/assets/images/playBack/DownIcon.svg";
import FullIcon from "@/assets/images/playBack/FullIcon.svg";
import ScreenshotIcon from "@/assets/images/playBack/ScreenshotIcon.svg";
import X3Icon from "@/assets/images/playBack/X3Icon.svg";
import { ResizeMode, Video } from "expo-av";
import { LinearGradient } from 'expo-linear-gradient';


type StatusIconComponent = React.ComponentType;

type FilterItem = {
    name: string;
    Icon: StatusIconComponent;
    Icona: StatusIconComponent;
    img: any;
    duration: number; // 视频时长（秒）
    currentTime: number; // 当前播放时间（秒）
    isPlaying: boolean; // 是否正在播放
    time: string
};

const FILTER_LIST: FilterItem[] = [
    {
        name: 'Fall Detection',
        Icon: StatusIcon1,
        Icona: StatusIcon1a,
        img: require('@/assets/videos/img.png'),
        duration: 150, // 2分30秒
        currentTime: 0,
        isPlaying: false,
        time: '15:21'
    },
    {
        name: 'Crowd Detection',
        Icon: StatusIcon2,
        Icona: StatusIcon2a,
        img: require('@/assets/videos/img_1.png'),
        duration: 120, // 2分钟
        currentTime: 0,
        isPlaying: false,
        time: '14:49'
    },
    {
        name: 'Facial Detection',
        Icon: StatusIcon3,
        Icona: StatusIcon3a,
        img: require('@/assets/videos/img_2.png'),
        duration: 90, // 1分30秒
        currentTime: 0,
        isPlaying: false,
        time: '13:31'
    },
    {
        name: 'Smoke Detection',
        Icon: StatusIcon4,
        Icona: StatusIcon4a,
        img: require('@/assets/videos/img.png'),
        duration: 180, // 3分钟
        currentTime: 0,
        isPlaying: false,
        time: '12:45'
    },
    {
        name: 'Line Crossing',
        Icon: StatusIcon5,
        Icona: StatusIcon5a,
        img: require('@/assets/videos/img_1.png'),
        duration: 200, // 3分20秒
        currentTime: 0,
        isPlaying: false,
        time: '12:00'
    },
];

type EventItemProps = {
    item: FilterItem;
    index: number;
    isPlaying: boolean;
    isLast: boolean;
    onPlay: (index: number) => void;
    onPause: (index: number) => void;
};

const EventItem = memo(function EventItem({ item, index, isPlaying, isLast, onPlay, onPause }: EventItemProps) {
    const Icon = item.Icon;

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const handlePress = () => {
        if (isPlaying) {
            onPause(index);
        } else {
            onPlay(index);
        }
    };

    return (
        <TouchableOpacity data-layer="Menu List"
            className="flex-row items-center justify-between px-5 mb-[30px]"
            key={index}
            onPress={handlePress}
        >
            <View className="flex-row items-center gap-[14px] ">
                <View className="w-9 h-9 rounded-full bg-[#f2f3f4]" style={{
                    width: scaleFont(36),
                    height: scaleFont(36)
                }}>
                    <View style={{
                        height: isLast ? 0 : scaleFont(80),
                        width: scaleFont(2),
                        backgroundColor: '#F2F3F4',
                        left: scaleFont(18),
                        position: 'absolute',
                        top: scaleFont(18),
                        zIndex: -1,
                    }}>
                    </View>
                    <Icon />
                </View>
                <View>
                    <Text
                        className="justify-start text-gray-900 font-bold font-['Roboto']"
                        style={{
                            fontSize: scaleFont(16)
                        }}>
                        {item.name}
                    </Text>
                    <Text
                        className="justify-start text-slate-500 font-normal font-['Roboto']"
                        style={{
                            fontSize: scaleFont(14),
                            marginTop: scaleFont(4)
                        }}>
                        {item.time}
                    </Text>
                </View>
            </View>

            <View className="w-24 h-16  rounded-[10px] overflow-hidden" style={{
                width: scaleFont(100),
                height: scaleFont(70)
            }}>
                <Image className="w-full h-full z-1 " size="cover" source={item.img}
                    alt="image"></Image>

                {isPlaying ? (
                    <View
                        className="absolute top-0 left-0 w-full h-full items-center justify-center bg-black/50">
                        <Text
                            className="justify-center text-white font-bold font-['Roboto']  "
                            style={{
                                fontSize: scaleFont(12)
                            }}>Playing
                        </Text>
                    </View>
                ) : null}
            </View>
        </TouchableOpacity>
    );
});

export default function ElementEventPlayback() {

    const [showShareDrawer, setShowShareDrawer] = useState(false);

    // download del
    const [handleType, setHandleType] = useState('')
    const [showFilterDrawer, setShowFilterDrawer] = useState(false)
    const [currentType, setCurrentType] = useState<string | number>('')
    const [screenshot, setScreenshot] = useState<any>('')
    const screenshotTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const [visible, setVisible] = useState(false);
    const [value, setValue] = useState<Date>(new Date());
    const [isPaused, setIsPaused] = useState(false);
    // 控件显隐
    const [showControls, setShowControls] = useState(true);
    const controlsHideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    // 视频进度与时长（毫秒）
    const videoRef = useRef<Video | null>(null);
    const [videoDurationMs, setVideoDurationMs] = useState(0);
    const [videoPositionMs, setVideoPositionMs] = useState(0);
    const [isSeeking, setIsSeeking] = useState(false);

    // 搜索框状态管理
    const [showSearchBox, setShowSearchBox] = useState(false);
    const [searchText, setSearchText] = useState('');
    const [debouncedSearchText, setDebouncedSearchText] = useState('');

    // 播放状态管理
    const [filterList, setFilterList] = useState<FilterItem[]>(() =>
        FILTER_LIST.map((item, index) => ({
            ...item,
            time: item.time,
            isPlaying: index === 0 // 默认第一个视频为播放状态
        }))
    );
    const [currentPlayingIndex, setCurrentPlayingIndex] = useState<number | null>(0); // 默认选中第一个
    const playTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

    // 防抖搜索处理
    const debouncedSearch = useMemo(
        () => debounce((text: string) => {
            setDebouncedSearchText(text);
            // 这里可以添加实际的搜索逻辑
            console.log('执行搜索:', text);
        }, 500),
        []
    );

    // 节流播放/暂停处理
    const throttledTogglePause = useMemo(
        () => throttle(() => {
            setIsPaused(prev => !prev);
        }, 300),
        []
    );

    // 节流视频切换处理
    const throttledPlayVideo = useMemo(
        () => throttle((index: number) => {
            // 停止当前播放的视频
            if (currentPlayingIndex !== null && currentPlayingIndex !== index) {
                setFilterList(prev => prev.map((item, i) =>
                    i === currentPlayingIndex ? { ...item, isPlaying: false } : item
                ));
            }

            // 开始播放选中的视频
            setCurrentPlayingIndex(index);
            setFilterList(prev => prev.map((item, i) =>
                i === index ? { ...item, isPlaying: true } : item
            ));
            setIsPaused(false);
        }, 200),
        [currentPlayingIndex]
    );

    // 节流截图处理
    const throttledScreenshot = useMemo(
        () => throttle(() => {
            setScreenshot(require('@/assets/videos/img.png'));
            if (screenshotTimeoutRef.current) {
                clearTimeout(screenshotTimeoutRef.current);
                screenshotTimeoutRef.current = null;
            }
            screenshotTimeoutRef.current = setTimeout(() => {
                setScreenshot('');
                screenshotTimeoutRef.current = null;
            }, 3000);
        }, 1000),
        []
    );

    const togglePause = useCallback(() => {
        throttledTogglePause();
    }, [throttledTogglePause]);

    // 显示控件并在2秒后隐藏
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

    const handleVideoPress = useCallback(() => {
        setShowControls(true);
        scheduleHideControls();
    }, [scheduleHideControls]);

    // 播放控制函数
    const playVideo = useCallback((index: number) => {
        throttledPlayVideo(index);
    }, [throttledPlayVideo]);

    // 初始化时开始播放第一个视频
    useEffect(() => {
        if (currentPlayingIndex === 0 && !isPaused) {
            // 第一个视频默认开始播放
        }
    }, []);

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

    const pauseVideo = useCallback((index: number) => {
        setFilterList(prev => prev.map((item, i) =>
            i === index ? { ...item, isPlaying: false } : item
        ));
        if (currentPlayingIndex === index) {
            setCurrentPlayingIndex(null);
            setIsPaused(true);
        }
    }, [currentPlayingIndex]);

    // 播放进度更新
    useEffect(() => {
        if (currentPlayingIndex !== null && !isPaused) {
            playTimerRef.current = setInterval(() => {
                setFilterList(prev => prev.map((item, index) => {
                    if (index === currentPlayingIndex && item.isPlaying) {
                        const newTime = item.currentTime + 1;
                        if (newTime >= item.duration) {
                            // 播放结束
                            return { ...item, currentTime: 0, isPlaying: false };
                        }
                        return { ...item, currentTime: newTime };
                    }
                    return item;
                }));
            }, 1000);
        } else {
            if (playTimerRef.current) {
                clearInterval(playTimerRef.current);
                playTimerRef.current = null;
            }
        }

        return () => {
            if (playTimerRef.current) {
                clearInterval(playTimerRef.current);
                playTimerRef.current = null;
            }
        };
    }, [currentPlayingIndex, isPaused]);

    // 获取当前播放的视频信息
    const currentVideo = useMemo(() => {
        if (currentPlayingIndex !== null) {
            return filterList[currentPlayingIndex];
        }
        return null;
    }, [currentPlayingIndex, filterList]);

    const handleConfirm = useCallback(() => {
        setShowShareDrawer(false)
        if (handleType === 'download') {

        } else {

        }
    }, [handleType])
    const handleCancel = useCallback(() => {
        setShowShareDrawer(false)
    }, [])
    const showPopup = useCallback((type: string) => {
        setHandleType(type)
        setShowShareDrawer(true)
    }, [])
    const handleScreenshot = useCallback(() => {
        throttledScreenshot();
    }, [throttledScreenshot])

    useEffect(() => {
        return () => {
            if (screenshotTimeoutRef.current) {
                clearTimeout(screenshotTimeoutRef.current);
                screenshotTimeoutRef.current = null;
            }
        };
    }, []);

    // 清理防抖节流定时器
    useEffect(() => {
        return () => {
            // 当前的debounce和throttle实现会自动清理定时器
        };
    }, []);

    const openFilter = useCallback(() => setShowFilterDrawer(true), [])

    // 搜索相关函数
    const toggleSearchBox = useCallback(() => {
        setShowSearchBox(prev => !prev);
        if (showSearchBox) {
            setSearchText(''); // 关闭搜索框时清空搜索文本
        }
    }, [showSearchBox]);

    const handleSearchTextChange = useCallback((text: string) => {
        setSearchText(text);
        debouncedSearch(text);
    }, [debouncedSearch]);

    const clearSearchText = useCallback(() => {
        setSearchText('');
    }, []);

    const keyExtractor = useCallback((item: FilterItem) => item.name, []);
    const renderItem = useCallback(({ item, index }: { item: FilterItem; index: number }) => (
        <EventItem
            item={item}
            index={index}
            isPlaying={item.isPlaying}
            isLast={filterList.length === index + 1}
            onPlay={playVideo}
            onPause={pauseVideo}
        />
    ), [filterList.length, playVideo, pauseVideo]);

    const CurrentFilterIcon: StatusIconComponent | null = useMemo(() => {
        if (currentType === '') return null;
        return FILTER_LIST[currentType as number]?.Icona ?? null;
    }, [currentType]);

    // 根据筛选类型和搜索关键字动态更新列表
    useEffect(() => {
        // 基础数据源应为完整列表，避免被上一次过滤结果影响
        let nextList: FilterItem[] = [...FILTER_LIST];

        // 类型过滤（通过索引定位）
        if (currentType !== '') {
            const idx = Number(currentType);
            if (!Number.isNaN(idx) && idx >= 0 && idx < FILTER_LIST.length) {
                nextList = [FILTER_LIST[idx]];
            }
        }

        // 关键词过滤（名称包含）
        const keyword = (debouncedSearchText || '').trim().toLowerCase();
        if (keyword) {
            nextList = nextList.filter(item => item.name.toLowerCase().includes(keyword));
        }

        // 重建播放状态：默认第一条为播放中（若存在）
        if (nextList.length > 0) {
            setFilterList(nextList.map((item, index) => ({
                ...item,
                // 进入新结果集时重置进度
                currentTime: 0,
                isPlaying: index === 0,
            })));
            setCurrentPlayingIndex(0);
            setIsPaused(false);
        } else {
            setFilterList([]);
            setCurrentPlayingIndex(null);
            setIsPaused(true);
        }
    }, [currentType, debouncedSearchText]);

    return (
        <>
            <View className="bg-white w-full h-full">
                <SafeAreaView style={{
                    paddingTop: Platform.OS === 'android' ? Constants.statusBarHeight : 0,
                    backgroundColor: '#fff'
                }}>
                </SafeAreaView>
                <TouchableOpacity className=" w-full z-1 relative bg-white  " activeOpacity={1} onPress={handleVideoPress}
                    style={{
                        height: scaleFont(218),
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
                    {showControls ? (<Text
                        className=" absolute right-4 top-4 justify-center text-white text-xs font-bold font-['Roboto']  tracking-tight [text-shadow:_0px_1px_3px_rgb(0_0_0_/_0.25)]"
                        style={{
                            fontSize: scaleFont(11),
                            letterSpacing: 0.05,
                        }}>
                        2025/08/05 11:39:43
                    </Text>) : null}
                    <TouchableOpacity className="absolute left-4 top-4" onPress={() => router.back()}>
                        <View className="w-6 h-6" style={{
                            width: scaleFont(24),
                            height: scaleFont(24)
                        }}>
                            <WhiteLeftArrow />
                        </View>
                    </TouchableOpacity>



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


                    {showControls ? (
                        <View className="h-5 absolute bottom-4 left-4 flex-row items-center" style={{
                            bottom: scaleFont(14),
                            zIndex:8
                        }}>
                            <Text
                                className="justify-center text-white text-xs font-normal font-['Roboto'] leading-tight tracking-tight"
                                style={{
                                    fontSize: scaleFont(12),
                                }}>
                                {(() => {
                                    const secs = Math.floor((videoPositionMs || 0) / 1000);
                                    const mm = Math.floor(secs / 60).toString().padStart(2, '0');
                                    const ss = (secs % 60).toString().padStart(2, '0');
                                    return `${mm}:${ss}`;
                                })()}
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
                                }}>
                                {(() => {
                                    const secs = Math.max(0, Math.floor((videoDurationMs || 0) / 1000));
                                    const mm = Math.floor(secs / 60).toString().padStart(2, '0');
                                    const ss = (secs % 60).toString().padStart(2, '0');
                                    return `${mm}:${ss}`;
                                })()}
                            </Text>
                        </View>
                    ) : null}

                    {showControls ? (
                        <View className=" absolute left-0 top-0 w-full h-full items-center justify-center z-1">
                            <View className="flex-row items-center justify-center" style={{ gap: scaleFont(16) }}>
                                <TouchableOpacity onPress={togglePause}
                                    style={{ width: scaleFont(40), height: scaleFont(40) }}>
                                    {isPaused ? <PlayIcon /> : <PauseIcon />}
                                </TouchableOpacity>
                            </View>
                        </View>
                    ) : null}

                    {showControls ? (
                        <View className="absolute items-center justify-center w-full" style={{
                            bottom: scaleFont(46),
                            zIndex:99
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
                    <View className="absolute right-4 bottom-4 ">
                        <LinearGradient className="absolute"
                            colors={['rgba(0,0,0,0.7)', 'rgba(0,0,0,0)']}  // 从深到浅（下到上）
                            start={{ x: 0.5, y: 1 }}   // 渐变起点在底部中间
                            end={{ x: 0.5, y: 0 }}     // 渐变终点在顶部中间  // 控制渐变终点
                            style={{
                                zIndex: 6,
                                width:scaleFont(375),
                                height: scaleFont(32),
                                right:scaleFont(-12),
                                bottom:scaleFont(-28),
                            }}>
                        </LinearGradient>
                        <View className="relative flex-row items-center justify-end gap-4 z-99" style={{zIndex: 9}}>
                            <TouchableOpacity onPress={handleScreenshot}>
                                <ScreenshotIcon width={scaleFont(16)} height={scaleFont(16)} />
                            </TouchableOpacity>
                            <TouchableOpacity>
                                <DownIcon width={scaleFont(16)} height={scaleFont(16)} />
                            </TouchableOpacity>
                            <TouchableOpacity>
                                <X3Icon width={scaleFont(16)} height={scaleFont(16)} />
                            </TouchableOpacity>
                            <TouchableOpacity>
                                <DelIcon width={scaleFont(16)} height={scaleFont(16)} />
                            </TouchableOpacity>
                            <TouchableOpacity>
                                <FullIcon width={scaleFont(16)} height={scaleFont(16)} />
                            </TouchableOpacity>
                        </View>
                    </View>

                </TouchableOpacity>


                <View className="flex-row items-center justify-between w-full " style={{
                    padding: scaleFont(18)
                }}>
                    {
                        !showSearchBox ?
                            <View className="flex-row gap-[6px]" style={{
                                gap: scaleFont(6)
                            }}>

                                <TouchableOpacity onPress={() => setVisible(true)}>
                                    <Text
                                        className="justify-center text-slate-500  font-bold font-['Roboto']" style={{
                                            fontSize: scaleFont(14)
                                        }}>
                                        08/08 | Today
                                    </Text>
                                </TouchableOpacity>


                                <View>
                                    <UpArrowIcon width={scaleFont(10)} height={scaleFont(10)} />
                                    <DownArrowIcon width={scaleFont(10)} height={scaleFont(10)} />
                                </View>
                            </View> : null
                    }

                    <View className="flex-row items-center" style={{
                        gap: scaleFont(15),
                    }}>

                        {
                            showSearchBox ? null :

                                <TouchableOpacity onPress={toggleSearchBox} style={{
                                    width: scaleFont(24),
                                    height: scaleFont(24)
                                }}>
                                    <SearchIcon />
                                </TouchableOpacity>
                        }

                        {showSearchBox && (
                            <View
                                className="flex-1 flex-row items-center  rounded-full  "
                                style={{
                                    height: scaleFont(46),
                                    marginRight: scaleFont(16),
                                    backgroundColor: '#f9fafb',
                                    paddingLeft: scaleFont(12)
                                }}>
                                {/* 搜索图标 */}
                                <View style={{ marginRight: scaleFont(8) }}>
                                    <SearchIcon />
                                </View>

                                {/* 输入框 */}
                                <TextInput
                                    value={searchText}
                                    onChangeText={handleSearchTextChange}
                                    placeholder="Please enter the event record"
                                    placeholderTextColor="#94A3B8"
                                    className=""
                                    style={{
                                        width: scaleFont(200),
                                        height: '100%',
                                        fontSize: scaleFont(14),
                                        color: '#121A26'
                                    }}
                                    autoFocus={true}
                                />

                                {/* 清除按钮 */}
                                {searchText.length > 0 ? (
                                    <TouchableOpacity onPress={clearSearchText}>
                                        <View style={{
                                            width: scaleFont(20),
                                            height: scaleFont(20),
                                            borderRadius: scaleFont(10),
                                            alignItems: 'center',
                                            justifyContent: 'center'
                                        }}>
                                            <ClearIcon2 width={scaleFont(18)} height={scaleFont(18)} />
                                        </View>
                                    </TouchableOpacity>
                                ) : <TouchableOpacity >
                                    <MicIcon width={scaleFont(20)} height={scaleFont(20)} />
                                </TouchableOpacity>}
                            </View>
                        )}

                        {
                            showSearchBox ? <TouchableOpacity onPress={() => {
                                setShowSearchBox(false)
                            }} style={{
                                width: scaleFont(24),
                                height: scaleFont(24)
                            }}>
                                <CloseIcon2 />
                            </TouchableOpacity>
                                : <TouchableOpacity onPress={openFilter} className="flex-row items-center justify-center" style={{
                                    width: scaleFont(24),
                                    height: scaleFont(24),
                                    marginTop: scaleFont(-4)
                                }}>
                                    {
                                        CurrentFilterIcon ? <CurrentFilterIcon /> :
                                            <FilterIcon />
                                    }
                                </TouchableOpacity>
                        }


                    </View>
                </View>


                <FlatList
                    data={filterList}
                    className="gap-4 w-full"
                    keyExtractor={keyExtractor}
                    initialNumToRender={5}
                    maxToRenderPerBatch={5}
                    windowSize={5}
                    removeClippedSubviews
                    showsVerticalScrollIndicator={false}
                    renderItem={renderItem}
                />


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
                                className="text-center justify-center text-gray-900   font-['Roboto'] font-bold mt-5"
                                style={{
                                    fontSize: scaleFont(16)
                                }}>
                                Filter
                            </Text>


                            <View className="w-full" style={{
                                marginTop: scaleFont(24),
                            }}>
                                {
                                    FILTER_LIST.map((item, index) => (
                                        <TouchableOpacity onPress={() => setCurrentType(index)} key={index}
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
                                                    {(() => {
                                                        const Icon = item.Icon;
                                                        return <Icon />
                                                    })()}

                                                </View>
                                                <Text
                                                    className="justify-start text-gray-900 text-sm font-medium font-['Roboto'] leading-tight"
                                                    style={{
                                                        fontSize: scaleFont(14)
                                                    }}>
                                                    {item.name}
                                                </Text>
                                            </View>

                                            <View className="w-5 h-5"
                                                style={{
                                                    width: scaleFont(18),
                                                    height: scaleFont(18)
                                                }}>
                                                {index === currentType ? <SelectIcon /> : <NoSelectIcon />}
                                            </View>
                                        </TouchableOpacity>
                                    ))
                                }

                            </View>


                            <View className="flex w-full flex-row items-center justify-center gap-2 mt-8 " style={{ marginBottom: scaleFont(20) }}>
                                <TouchableOpacity onPress={() => {

                                    setShowFilterDrawer(false)
                                    setCurrentType('')
                                }

                                }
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
            <DateTimePickerModal
                visible={visible}
                value={value}
                onCancel={() => setVisible(false)}
                onConfirm={(d) => {
                    setValue(d);
                    setVisible(false);
                }}
            />
        </>
    );
}