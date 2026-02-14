import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Image } from "@/components/ui/image";
import {
    View,
    FlatList,
    TouchableOpacity,
    Text,
    ActivityIndicator,
    StyleSheet,
    RefreshControl,
    ImageBackground
} from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
// import {ResizeMode, Video} from 'expo-av';
import { router } from "expo-router";
import RecIcon from '@/assets/images/common/RecIcon'
import ShareIcon from '@/assets/images/common/ShareIcon'
import SmallCollectIcon from '@/assets/images/common/SmallCollectIcon'
import SmallShareIcon from '@/assets/images/common/SmallShareIcon'
import CollectIcon from '@/assets/images/common/CollectIcon'
import CollectIconActive from '@/assets/images/common/CollectIconActive'
import PlayIcon from "@/assets/images/status/playIcon";
import FullIcon from "@/assets/images/liveList/FullIcon.svg";
import PauseIcon from "@/assets/images/liveList/PauseIcon.svg";
import VoiceIcon from "@/assets/images/liveList/VoiceIcon.svg";
import { scaleFont } from "@/styles/common";
import WebviewVideo, { WebviewVideoRef } from '@/components/common/WebviewVideo';
import NoData from "@/components/common/NoData";

const videoCover = require('@/assets/images/BlurBg.png');

export default function LiveList({ columns = 1, data, sortType = 'default' }: { columns: number, data?: any[], sortType?: 'alarm' | 'default' }) {
    const [refreshing, setRefreshing] = useState(false);
    const videoRefs = useRef<Record<string, WebviewVideoRef | null>>({}); // 保存每个视频的 ref
    const [listKey, setListKey] = useState(0);
    const [loadingMap, setLoadingMap] = useState<Record<string, boolean>>({}); // 每个视频的加载状态
    const [playingMap, setPlayingMap] = useState<Record<string, boolean>>({}); // 每个视频的播放状态
    const [loadedMap, setLoadedMap] = useState<Record<string, boolean>>({}); // 每个视频是否已加载
    const [currentPlayingId, setCurrentPlayingId] = useState<string | null>(null); // 当前正在播放的视频ID
    const visibleIdsRef = useRef<Set<string>>(new Set()); // 当前可视的视频 id 集合
    const viewabilityConfig = useRef({ itemVisiblePercentThreshold: 60 });
    const onViewableItemsChanged = useRef(({ viewableItems }: any) => {
        const newVisible = new Set<string>(
            (viewableItems || []).map((v: any) => (v?.item?.id ?? v?.key)).filter(Boolean)
        );
        visibleIdsRef.current = newVisible;
        // 根据可视状态和播放状态控制播放/暂停
        Object.entries(videoRefs.current || {}).forEach(([id, ref]) => {
            const shouldPlay = newVisible.has(id) && playingMap[id] && currentPlayingId === id;
            try {
                if (shouldPlay) {
                    ref?.send?.('play');
                } else {
                    ref?.send?.('pause');
                }
            } catch { }
        });
    });

    // 动态时间：每秒刷新一次
    const [now, setNow] = useState<Date>(new Date());
    useEffect(() => {
        const timer = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);
    const formatDateTime = (d: Date) => {
        const pad = (n: number) => (n < 10 ? `0${n}` : `${n}`);
        const y = d.getFullYear();
        const m = pad(d.getMonth() + 1);
        const day = pad(d.getDate());
        const h = pad(d.getHours());
        const mi = pad(d.getMinutes());
        const s = pad(d.getSeconds());
        return `${y}/${m}/${day} ${h}:${mi}:${s}`;
    };
    // 下拉刷新
    const handleRefresh = () => {
        setRefreshing(true);
        setTimeout(() => setRefreshing(false), 1000); // 模拟网络请求
    };

    // 当排序类型改变时，重新渲染列表
    useEffect(() => {
        setListKey(prev => prev + 1);
    }, [sortType]);

    // 点击播放图标开始加载并播放视频
    const handlePlayVideo = async (item: any) => {
        // 暂停并重置所有其他视频的状态
        Object.keys(playingMap).forEach(async (videoId) => {
            if (videoId !== item.id && (playingMap[videoId] || loadingMap[videoId])) {
                try { videoRefs.current[videoId]?.send?.('pause'); } catch { }
                // 重置其他视频的状态，让它们重新显示播放图标
                setPlayingMap(prev => ({ ...prev, [videoId]: false }));
                setLoadingMap(prev => ({ ...prev, [videoId]: false }));
                setLoadedMap(prev => ({ ...prev, [videoId]: false }));
            }
        });

        // 标记视频为已加载，并开始加载状态
        setLoadedMap(prev => ({ ...prev, [item.id]: true }));
        setLoadingMap(prev => ({ ...prev, [item.id]: true }));
        setPlayingMap(prev => ({ ...prev, [item.id]: true }));
        setCurrentPlayingId(item.id);

        // 等待一帧后开始播放，确保视频组件已渲染
        setTimeout(() => {
            if (visibleIdsRef.current.has(item.id)) {
                try {
                    // 先设置流地址（区分 mp4 / whep），再尝试播放
                    const raw = item.streamUrl;
                    const isMp4 = (item?.type === 'mp4') || (typeof raw === 'string' && /\.mp4(\?|$)/i.test(raw));
                    if (isMp4) {
                        const url = raw.uri
                        console.log(333333, url)
                        videoRefs.current[item.id]?.setMp4?.({ url });
                    } else {
                        const url = String(raw || '').trim();
                        videoRefs.current[item.id]?.setQuality?.({ endpoint: url });
                    }
                    videoRefs.current[item.id]?.setMuted?.(true);
                    videoRefs.current[item.id]?.send?.('play');
                } catch { }
            }
        }, 100);
    };

    // 点击暂停按钮暂停视频并重置状态
    const handlePauseVideo = (item: any) => {
        try {
            // 暂停视频播放
            videoRefs.current[item.id]?.send?.('pause');
        } catch { }

        // 重置该视频的所有状态
        setPlayingMap(prev => ({ ...prev, [item.id]: false }));
        setLoadingMap(prev => ({ ...prev, [item.id]: false }));
        setLoadedMap(prev => ({ ...prev, [item.id]: false }));
        setCurrentPlayingId(null);
    };

    // 点击进入全屏（跳转前释放预览播放器资源，避免解码器占用）
    const navigateToFullscreen = async (item: any) => {
        try {
            const refs = Object.values(videoRefs.current || {});
            for (const ref of refs) {
                try { ref?.send?.('pause'); } catch { }
            }
        } catch { }
        router.push({
            pathname: "/camera/details", params: {
                ...item
            }
        });
    };
    // 点击固定
    const handleFixVideo = (item: any) => {
        item.isPin = !item.isPin;
    }
    useFocusEffect(
        useCallback(() => {
            // 页面获得焦点：强制重建列表项，重新创建播放器实例，避免卸载后黑屏
            setListKey((k) => k + 1);
            // 兜底：尝试恢复现有 ref（若仍存在未卸载的实例）
            Object.values(videoRefs.current).forEach((ref) => {
                try { ref?.send?.('play'); } catch { }
            });
            return async () => {
                try {
                    const refs = Object.values(videoRefs.current || {});
                    for (const ref of refs) {
                        try { ref?.send?.('pause'); } catch { }
                    }
                } catch { }
                // 页面失焦：全部暂停
                Object.values(videoRefs.current).forEach((ref) => {
                    try { ref?.send?.('pause'); } catch { }
                });
            };
        }, [])
    );

    // 渲染单个直播卡片
    const RenderItem = ({ item }: { item: any }) => (
        <View
            className="bg-white backdrop-blur-[6px]"
            style={{
                width: columns == 1 ? '100%' : '48%',
                height: columns == 1 ? 'auto' : scaleFont(94),
                marginRight: columns == 1 ? 0 : scaleFont(12),
                marginBottom: columns == 1 ? scaleFont(16) : scaleFont(8),
                borderRadius: scaleFont(20),
            }}>

            <View
                className="w-full relative overflow-hidden bg-black" style={{borderRadius:columns == 1? scaleFont(20) : scaleFont(10)}}>
                {/* 封面图（加载时显示模糊效果） */}
                {/*<Image*/}
                {/*    source={{uri: item.coverUrl}}*/}
                {/*    style={styles.coverImage}*/}
                {/*    blurRadius={1}*/}
                {/*/>*/}

                {/* 视频预览（只有点击播放后才加载） */}
                {loadedMap[item.id] ? (
                    <WebviewVideo
                        ref={(ref) => { videoRefs.current[item.id] = ref; }}
                        sourceUri={item.streamUrl}
                        height={columns == 1 ? scaleFont(208) : scaleFont(94)}
                        backgroundColor={'#000'}
                        onEvent={(e) => {
                            if (e?.type === 'web_ready') {
                                // Web 页面已就绪，设置清晰度并根据状态播放
                                try {
                                    const raw = item.streamUrl;
                                    const isMp4 = (item?.type === 'mp4') || (typeof raw === 'string' && /\.mp4/i.test(raw));
                                    if (isMp4) {
                                        const url = raw.uri
                                        videoRefs.current[item.id]?.setMp4?.({ url });
                                    } else {
                                        const url = String(raw || '').trim();
                                        videoRefs.current[item.id]?.setQuality?.({ endpoint: url });
                                    }
                                } catch { }
                                setLoadingMap((m) => ({ ...m, [item.id]: false }));
                                const shouldPlay = visibleIdsRef.current.has(item.id) && playingMap[item.id] && currentPlayingId === item.id;
                                try {
                                    videoRefs.current[item.id]?.setMuted?.(true);
                                    if (shouldPlay) {
                                        videoRefs.current[item.id]?.send?.('play');
                                    } else {
                                        videoRefs.current[item.id]?.send?.('pause');
                                    }
                                } catch { }
                            }
                            if (e?.type === 'error') {
                                setLoadingMap((m) => ({ ...m, [item.id]: false }));
                            }
                        }}
                    />
                ) : (
                    // 未加载时显示占位图
                    <View style={{
                        width: columns == 1 ? scaleFont(208, 4) : scaleFont(94, 4),
                        height: columns == 1 ? scaleFont(208) : scaleFont(94),
                        backgroundColor: 'rgba(255,255,255,0.9)',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}>
                        <Text style={{ color: '#666', fontSize: scaleFont(12) }}>点击播放</Text>
                    </View>
                )}
                {/*{loadedMap[item.id] && loadingMap[item.id] === true && (*/}
                {/*    <View style={{*/}
                {/*        position: 'absolute',*/}
                {/*        left: 0,*/}
                {/*        top: 0,*/}
                {/*        right: 0,*/}
                {/*        bottom: 0,*/}
                {/*        alignItems: 'center',*/}
                {/*        justifyContent: 'center',*/}
                {/*        backgroundColor: 'rgba(0, 0, 0, 0.5)',*/}
                {/*    }}>*/}
                {/*        <ActivityIndicator size="large" color="#ffffff" />*/}
                {/*    </View>*/}
                {/*)}*/}

                {/* 高斯玻璃效果覆盖层和播放图标 */}
                {!loadedMap[item.id] && (
                    <ImageBackground source={videoCover} resizeMode="cover" style={{
                        position: 'absolute',
                        left: 0,
                        top: 0,
                        right: 0,
                        bottom: 0,
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}>
                        <TouchableOpacity
                            onPress={() => handlePlayVideo(item)}
                            style={{
                                width: columns == 1 ? scaleFont(40) : scaleFont(24),
                                height: columns == 1 ? scaleFont(40) : scaleFont(24),
                                borderRadius:columns == 1? scaleFont(20) : scaleFont(10),
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        >
                            <PlayIcon />
                        </TouchableOpacity>
                    </ImageBackground>
                )}

                {/*todo RecIcon根据相机是否开启录制显示*/}
                {/*<View className="absolute top-5 left-6" style={{*/}
                {/*    width: columns == 1 ? scaleFont(48) : scaleFont(34),*/}
                {/*    height: columns == 1 ? scaleFont(26) : scaleFont(18),*/}
                {/*    position: 'absolute',*/}
                {/*    left: columns == 1 ? scaleFont(16) : scaleFont(8),*/}
                {/*    top: columns == 1 ? scaleFont(16) : scaleFont(8),*/}
                {/*    zIndex: 1,*/}
                {/*}}>*/}
                {/*    <RecIcon/>*/}
                {/*</View>*/}


                {/* 只在当前播放的视频上显示时间 */}
                {currentPlayingId === item.id && playingMap[item.id] && (
                    <Text
                        className="absolute z-99 justify-center text-white  font-bold font-['Roboto']   [text-shadow:_0px_1px_3px_rgb(0_0_0_/_0.25)]"
                        numberOfLines={1}
                        ellipsizeMode="tail"
                        style={{
                            fontSize: columns == 1 ? scaleFont(12) : scaleFont(8),
                            right: columns == 1 ? scaleFont(16) : scaleFont(8),
                            top: columns == 1 ? scaleFont(16) : scaleFont(6),
                            maxWidth: columns == 1 ? scaleFont(150) : scaleFont(120),
                        }}>
                        {formatDateTime(now)}
                    </Text>
                )}

                {
                    currentPlayingId === item.id && playingMap[item.id] ? (<View className='absolute w-full flex-row items-center justify-between' style={{
                        bottom: columns == 1 ? scaleFont(18) : '33%',
                        paddingHorizontal: scaleFont(24),
                        justifyContent: columns == 1 ? 'space-between' : 'center'
                    }}>
                        {
                            columns == 1 ? <TouchableOpacity>
                                <VoiceIcon width={scaleFont(40)} height={scaleFont(40)}></VoiceIcon>
                            </TouchableOpacity> : null
                        }

                        <TouchableOpacity onPress={() => handlePauseVideo(item)}>
                            <PauseIcon width={columns == 1 ? scaleFont(40) : scaleFont(24)} height={scaleFont(40)}></PauseIcon>
                        </TouchableOpacity>
                        {
                            columns == 1 ? <TouchableOpacity onPress={() => {
                                router.push({
                                    pathname: "/camera/fullscreen", params: {
                                        ...item
                                    }
                                });
                            }}>
                                <FullIcon width={scaleFont(40)} height={scaleFont(40)}></FullIcon>
                            </TouchableOpacity> : null
                        }
                    </View>) : null
                }
            </View>

            {
                columns == 1 ? <View className="flex-row items-center justify-between pt-3 pb-3 pl-3 pr-3">
                    <View className=" " style={{ width: '60%', marginRight: scaleFont(8) }}>
                        <Text
                            className="justify-center text-gray-900  font-bold font-['Roboto']  "
                            numberOfLines={1}
                            ellipsizeMode="tail"
                            style={{
                                fontSize: scaleFont(16),
                                letterSpacing: scaleFont(0.2)
                            }}>
                            {item.title}
                        </Text>
                        <Text style={{
                            color: '#64748B',
                            fontSize: scaleFont(12),
                            letterSpacing: scaleFont(0.2)
                        }}>{item.ip}</Text>
                    </View>
                    <View className="flex-row items-center gap-3" style={{
                        gap: scaleFont(10)
                    }}>
                        <TouchableOpacity onPress={() => handleFixVideo(item)} className="w-11 h-11" style={{
                            width: scaleFont(44),
                            height: scaleFont(44),
                        }}>{item.isPin ? <CollectIconActive /> : <CollectIcon />}
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => navigateToFullscreen(item)} className="w-11 h-11" style={{
                            width: scaleFont(44),
                            height: scaleFont(44),
                        }}>
                            <ShareIcon />
                        </TouchableOpacity>
                    </View>
                </View> : <View className="absolute flex-row items-center justify-between" style={{
                    bottom: scaleFont(4),
                    left: scaleFont(8),
                    right: scaleFont(8),
                }}>
                    <View  style={{ flex: 1, paddingTop:scaleFont(10), marginRight: scaleFont(8) }}>
                        <View className='flex-row items-start justify-between relative' style={{height: scaleFont(11)}}>
                            <Text
                                className="text-white font-bold font-['Roboto']"
                                numberOfLines={1}
                                ellipsizeMode="tail"
                                style={{
                                    fontSize: scaleFont(10),
                                    flex: 1,
                                    textShadowColor: 'rgba(0, 0, 0, 0.5)',
                                    textShadowOffset: { width: 0, height: 1 },
                                    textShadowRadius: 2,
                                }}>
                                {item.title}
                            </Text>
                            {item.hasAlarm && (
                            <View className="ml-1 px-1.5 py-0.5 bg-red-500 rounded-full absolute right-0" style={{
                                top: scaleFont(-2),
                                marginLeft: scaleFont(4),
                                paddingHorizontal: scaleFont(4),
                                paddingVertical: scaleFont(2),
                                backgroundColor: '#EF4444',
                                borderRadius: scaleFont(8),
                            }}>
                                <Text className="text-white text-xs font-bold" style={{
                                    fontSize: scaleFont(8),
                                    color: 'white',
                                    fontWeight: 'bold',
                                }}>
                                    {item.alarmCount}
                                </Text>
                            </View>
                        )}
                        </View>
                         <Text style={{
                                color: '#fff',
                                 textShadowColor: 'rgba(0, 0, 0, 0.5)',
                                    textShadowOffset: { width: 0, height: 1 },
                                    textShadowRadius: 2,
                                fontSize: scaleFont(8),
                                letterSpacing: scaleFont(0.2)
                            }}>{item.ip}</Text>
                    </View>

                    <View className="flex-row items-center gap-3" style={{
                        gap: scaleFont(8),
                    }}>
                        <TouchableOpacity className="w-11 h-11" style={{
                            width: scaleFont(24),
                            height: scaleFont(24),
                        }}>
                            <SmallCollectIcon />
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => navigateToFullscreen(item)} className="w-11 h-11" style={{
                            width: scaleFont(24),
                            height: scaleFont(24),
                        }}>
                            <SmallShareIcon />
                        </TouchableOpacity>
                    </View>
                </View>
            }

        </View>
    );

    // 使用传入的数据或默认数据
    // 排序逻辑
    const getSortedData = useCallback((originalData: any[]) => {
        if (sortType === 'alarm') {
            // 按报警状态和报警数量排序
            return [...originalData].sort((a, b) => {
                // 有报警的排在前面
                if (a.hasAlarm && !b.hasAlarm) return -1;
                if (!a.hasAlarm && b.hasAlarm) return 1;

                // 如果都有报警，按报警数量降序排列
                if (a.hasAlarm && b.hasAlarm) {
                    return b.alarmCount - a.alarmCount;
                }

                // 如果都没有报警，按最后更新时间降序排列
                return b.lastUpdateTime.getTime() - a.lastUpdateTime.getTime();
            });
        } else {
            // 默认排序：按最后更新时间降序排列
            return [...originalData].sort((a, b) =>
                b.lastUpdateTime.getTime() - a.lastUpdateTime.getTime()
            );
        }
    }, [sortType]);

    const displayData = getSortedData(data || []);

    return (
        <>
            {
                columns == 1 ? <FlatList
                    data={displayData}
                    key={`flatlist-${listKey}`}
                    renderItem={RenderItem}
                    keyExtractor={(item) => item.id}
                    numColumns={1}
                    className="bg-transparent w-full"
                    scrollEnabled={false}
                    refreshControl={
                        <RefreshControl
                            refreshing={refreshing}
                            onRefresh={handleRefresh}
                        />
                    }
                    viewabilityConfig={viewabilityConfig.current}
                    onViewableItemsChanged={onViewableItemsChanged.current}
                    onEndReached={() => console.log('加载更多...')}
                /> :
                    <FlatList
                        data={displayData}
                        key={`flatlist2-${listKey}`}
                        renderItem={RenderItem}
                        keyExtractor={(item) => item.id}
                        numColumns={2}
                        className="bg-transparent w-full"
                        scrollEnabled={false}
                        refreshControl={
                            <RefreshControl
                                refreshing={refreshing}
                                onRefresh={handleRefresh}
                            />
                        }
                        contentContainerStyle={{
                            justifyContent: 'space-between',
                            gap: scaleFont(6),
                        }}
                        viewabilityConfig={viewabilityConfig.current}
                        onViewableItemsChanged={onViewableItemsChanged.current}
                        onEndReached={() => console.log('加载更多...')}
                    />
            }

            {
                displayData && displayData.length > 0 && <Text
                    className="text-center justify-start text-gray-400  font-normal font-['Roboto'] leading-tight"
                    numberOfLines={1}
                    ellipsizeMode="tail"
                    style={{
                        fontSize: scaleFont(14),
                        paddingHorizontal: scaleFont(16),
                    }}>No more~
                </Text>
            }

            {
                displayData.length === 0 && <NoData />
            }

        </>

    );
}

const styles = StyleSheet.create({
    card: {
        flex: 1,
        margin: 8,
        borderRadius: 12,
        overflow: 'hidden',
        backgroundColor: '#fff',
        elevation: 3, // Android 阴影
        shadowColor: '#000', // iOS 阴影
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
    },
    coverImage: {
        width: '100%',
        height: 120,
        position: 'absolute',
        top: 0,
        left: 0,
    },
    videoPreview: {
        width: '100%',
        height: scaleFont(208),
    },
    liveBadge: {
        position: 'absolute',
        top: 10,
        left: 10,
        backgroundColor: 'red',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
    },
    liveText: {
        color: 'white',
        fontSize: 12,
        fontWeight: 'bold',
    },
    viewerCount: {
        position: 'absolute',
        top: 10,
        right: 10,
        backgroundColor: 'rgba(0,0,0,0.5)',
        color: 'white',
        padding: 4,
        borderRadius: 4,
        fontSize: 12,
    },
    title: {
        padding: 8,
        fontSize: 14,
        fontWeight: 'bold',
    },
    row: {
        flex: 1,
        justifyContent: 'space-between',
    },
});
