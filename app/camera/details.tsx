import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {useFocusEffect} from '@react-navigation/native';
import {Box} from "@/components/ui/box";
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Platform,
    Pressable,
    ScrollView,
    SafeAreaView
} from 'react-native';
import Constants from "expo-constants";
import {Image} from "@/components/ui/image";
import {router, useLocalSearchParams} from "expo-router";
import BackIcon from "@/assets/icons/BackIcon";
import DotsIcon from "@/assets/images/common/DotsIcon";
import {scaleFont} from "@/styles/common";
import PlayIcon from "@/assets/images/camera/PlayIcon";
import StorgeIcon from "@/assets/images/camera/StorgeIcon";
import DetectionIcon from "@/assets/images/camera/DetectionIcon";
import ControlIcon from "@/assets/images/camera/ControlIcon";
import CameraIcon from "@/assets/images/camera/CameraIcon";
import CameraIconA from "@/assets/images/camera/CameraIconA";
import SteeringIcon from "@/assets/images/camera/SteeringIcon";
import SteeringIconA from "@/assets/images/camera/SteeringIconA";
import MicIcon from "@/assets/images/camera/MicIcon";
import MicIconA from "@/assets/images/camera/MicIconA";
import VideoIcon from "@/assets/images/camera/VideoIcon";
import VideoIconA from "@/assets/images/camera/VideoIconA";
import {SvgXml} from "react-native-svg";
import VideoBox, {type VideoBoxRef} from "@/components/common/VideoBox";
import {Drawer, DrawerBackdrop, DrawerBody, DrawerContent, DrawerFooter} from "@/components/ui/drawer";
import SelectIcon from "@/assets/images/common/SelectIcon";
import SelectIcon2 from "@/assets/images/common/SelectIcon2";
import NoSelectIcon from "@/assets/images/common/NoSelectIcon";
import {Slider, SliderFilledTrack, SliderThumb, SliderTrack} from "@/components/ui/slider";

interface handleFace {
    name: string;
    icon: any;
    width: number;
    height: number;
    path: string;
    id: string;
}

interface VideoHandleFace {
    icon: any;
    iconA: any;
    id: number;
    active: boolean;
}

const LiveDetail = () => {
    const params = useLocalSearchParams();
    const {streamUrl} = params;
    type Direction = 'up' | 'down' | 'left' | 'right' | 'center';

    const [ControlPanelPopup, setControlPanelPopup] = useState(false)
    const [selectDeal, setSelectDeal] = useState(false); //
    const [showControlPanel, setShowControlPanel] = useState(false); //
    const videoRef = useRef<VideoBoxRef | null>(null);
    const [videoKey, setVideoKey] = useState(0); // 用于强制重建 WebView/WebRTC，解决返回后画面停滞
    const area = useMemo(() => scaleFont(190), []); // 圆盘直径
    const dotSize = useMemo(() => scaleFont(6), []);
    const edgeTouch = useMemo(() => scaleFont(84), []); // 边缘触控区大小

    const bgColor = '#EEF1F5'; // 浅灰背景
    const dotColor = '#6B7C93'; // 深灰蓝小圆点
    const [currentAction, setCurrentAction] = useState<string>('');
    const [networkSpeed, setNetworkSpeed] = useState<string>('483 KB/S'); // 网络速度状态
    // 定时器与长按加速控制
    const rotateTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const ptzTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const pressStartAtRef = useRef<number>(0);
    const getStepDeg = useCallback(() => {
        const elapsed = Date.now() - (pressStartAtRef.current || Date.now());
        if (elapsed < 500) return 2;
        if (elapsed < 1500) return 4;
        if (elapsed < 3000) return 6;
        return 8;
    }, []);
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null); // [deprecated] 兼容旧逻辑，稍后移除
    const lockedDirRef = useRef<Direction | null>(null);
    const centerTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const sendPTZ = useCallback((direction: Direction) => {
        // TODO: 在此对接实际云台控制接口
        // 例如: api.controlPTZ({ direction, speed: 1 })
        // 当前先打印模拟
        console.log('PTZ ->', direction);
    }, []);
    const [eventList, setEventList] = useState([
        {
            name: 'Crowd Detection',
            img: require('@/assets/videos/img.png'),
            time: '13:31'
        },
        {
            name: "Facial Detection",
            img: require('@/assets/videos/img_1.png'),

            time: "12:45"
        },
        {
            name: 'Smoke Detection',
            img: require('@/assets/videos/img_2.png'),

            time: '11:11'
        }
    ])

    const startMove = useCallback((direction: Direction) => {
        // 本次触控周期锁定方向，避免误触切换到其他方向（例如松手瞬间误触 right）
        if (lockedDirRef.current && lockedDirRef.current !== direction) return;
        if (!lockedDirRef.current) lockedDirRef.current = direction;
        setCurrentAction(direction.toUpperCase());
        pressStartAtRef.current = Date.now();

        // 立即发送一次 PTZ
        sendPTZ(direction);

        // 立即进行一次旋转（使用当前步进）
        try {
            const step = getStepDeg();
            if (direction === 'left') videoRef.current?.rotateYaw(-step);
            else if (direction === 'right') videoRef.current?.rotateYaw(step);
            else if (direction === 'up') videoRef.current?.rotatePitch(-step);
            else if (direction === 'down') videoRef.current?.rotatePitch(step);
        } catch {
        }

        // 启动连续旋转（更高频），每 60ms 根据长按时长自适应步进
        if (rotateTimerRef.current) clearInterval(rotateTimerRef.current);
        rotateTimerRef.current = setInterval(() => {
            try {
                const step = getStepDeg();
                if (direction === 'left') videoRef.current?.rotateYaw(-step);
                else if (direction === 'right') videoRef.current?.rotateYaw(step);
                else if (direction === 'up') videoRef.current?.rotatePitch(-step);
                else if (direction === 'down') videoRef.current?.rotatePitch(step);
            } catch {
            }
        }, 60);

        // 启动 PTZ 循环（低频），每 200ms 发送一次方向
        if (ptzTimerRef.current) clearInterval(ptzTimerRef.current);
        ptzTimerRef.current = setInterval(() => sendPTZ(direction), 200);
    }, [getStepDeg, sendPTZ]);

    const stopMove = useCallback(() => {
        // 停止 PTZ 循环
        if (ptzTimerRef.current) {
            clearInterval(ptzTimerRef.current);
            ptzTimerRef.current = null;
        }
        // 停止旋转循环
        if (rotateTimerRef.current) {
            clearInterval(rotateTimerRef.current);
            rotateTimerRef.current = null;
        }
        setCurrentAction('');
        lockedDirRef.current = null;
        pressStartAtRef.current = 0;
        // 可选：发送停止命令
        sendPTZ('stop' as any)
    }, []);

    const onCenterPress = useCallback(() => {
        setCurrentAction('CENTER');
        sendPTZ('center');
        if (centerTimeoutRef.current) {
            clearTimeout(centerTimeoutRef.current);
        }
        centerTimeoutRef.current = setTimeout(() => setCurrentAction(''), 300);
    }, [sendPTZ]);

    useEffect(() => {
        return () => {
            if (ptzTimerRef.current) {
                clearInterval(ptzTimerRef.current);
                ptzTimerRef.current = null;
            }
            if (rotateTimerRef.current) {
                clearInterval(rotateTimerRef.current);
                rotateTimerRef.current = null;
            }
            if (centerTimeoutRef.current) {
                clearTimeout(centerTimeoutRef.current);
                centerTimeoutRef.current = null;
            }
        };
    }, []);

    // 生成随机网络速度的函数
    const generateRandomSpeed = useCallback(() => {
        const speeds = ['128', '256', '384', '512', '640', '768', '896', '1024', '1152', '1280'];
        const randomSpeed = speeds[Math.floor(Math.random() * speeds.length)];
        return `${randomSpeed} KB/S`;
    }, []);

    // 页面聚焦时重建播放器，避免在其他页面久留返回后 WebRTC 画面卡住
    useFocusEffect(
        React.useCallback(() => {
            setVideoKey(k => k + 1);
            setShowControlPanel(false);
            
            // 启动网络速度更新定时器
            const speedInterval = setInterval(() => {
                setNetworkSpeed(generateRandomSpeed());
            }, 2000); // 每2秒更新一次
            
            return () => {
                setShowControlPanel(false);
                clearInterval(speedInterval);
            };
        }, [generateRandomSpeed])
    );

    const handleVideo = (item: VideoHandleFace) => {
        if (item.id === 1) {
            // 切换麦克风
            setVideoHandleList(list => list.map(v => v.id === 1 ? {...v, active: !v.active} : v));
            try {
                (videoRef.current as any)?.toggleMic?.();
            } catch {
            }
            return;
        }
        if (item.id === 2) {
            // 快照：瞬时高亮
            videoRef.current?.takeSnapshot();
            setVideoHandleList(list => list.map(v => v.id === 2 ? {...v, active: true} : v));
            setTimeout(() => {
                setVideoHandleList(list => list.map(v => v.id === 2 ? {...v, active: false} : v));
            }, 600);
            try {
                (videoRef.current as any)?.captureSnapshot?.();
            } catch {
            }
            return;
        }
        if (item.id === 3) {
            // 录制开始/停止
            setVideoHandleList(list => list.map(v => v.id === 3 ? {...v, active: !v.active} : v));
            try {
                const isNextActive = !item.active;
                if (isNextActive) (videoRef.current as any)?.startRecording?.();
                else (videoRef.current as any)?.stopRecording?.();
            } catch {
            }
            return;
        }
        if (item.id === 4) {
            setShowControlPanel(!showControlPanel)
        }
    };

    const [VideoHandleList, setVideoHandleList] = useState<VideoHandleFace[]>([
        {
            id: 1,
            icon: <MicIcon/>,
            iconA: <MicIconA/>,
            active: false,
        },
        {
            id: 2,
            icon: <CameraIcon/>,
            iconA: <CameraIconA/>,
            active: false,
        },
        {
            id: 3,
            icon: <VideoIcon/>,
            iconA: <VideoIconA/>,
            active: false,
        },
        {
            id: 4,
            icon: <SteeringIcon/>,
            iconA: <SteeringIconA/>,
            active: false,
        },
    ])

    const handleList: handleFace[] = [
        {
            id: "1",
            name: "Playback",
            icon: <PlayIcon/>,
            width: scaleFont(18),
            height: scaleFont(18),
            path: '/camera/playback'
        },
        {
            id: "2",
            name: "Storage",
            icon: <StorgeIcon/>,
            width: scaleFont(20),
            height: scaleFont(20),
            path: '/camera/storage'
        },
        {
            id: "3",
            name: "Detection List",
            icon: <DetectionIcon/>,
            width: scaleFont(17),
            height: scaleFont(17),
            path: '/camera/detectionList'
        },
        {
            id: '4',
            name: "Control Panel",
            icon: <ControlIcon/>,
            width: scaleFont(22),
            height: scaleFont(22),
            path: ''
        }
    ]

    const [RotationList, setRotationList] = useState([
        {
            name: 'Node',
            selected: true
        },
        {
            name: 'Regular',
            selected: false
        },
        {
            name: "Random",
            selected: false
        }
    ])

    const cutRotation = (item: any, index: number) => {
        setRotationList(prevList =>
            prevList.map((rotationItem, i) => ({
                ...rotationItem,
                selected: i === index
            }))
        );
    }

    const linkTo = (item: handleFace) => {
        if (item.path) {
            router.push({
                pathname: item.path,
                params: {
                    ...params
                }
            });
        } else {
            setControlPanelPopup(true)
        }
    }

    return (
        <>
                <View className="bg-[rgba(248,249,251,0.2)]  bg-white">
                    <SafeAreaView style={{
                        backgroundColor: '#fff',
                        paddingTop: Platform.OS === 'android' ? Constants.statusBarHeight : 0,
                    }}>
                        <View className="flex flex-row items-center justify-between w-100vw h-14 pl-4 pr-4 bg-white"
                              style={{
                                  height: scaleFont(56)
                              }}>
                            <TouchableOpacity onPress={() => router.back()}>
                                <BackIcon></BackIcon>
                            </TouchableOpacity>
                            <View>
                                <Text data-layer="Title"
                                      className="Title text-center justify-center text-gray-900 text-lg font-bold font-['Roboto']  "
                                      style={{
                                          fontSize: scaleFont(18)
                                      }}>
                                    Raiden Camera
                                </Text>
                                <Text
                                    className="justify-center text-center text-zinc-500 text-xs font-normal font-['Roboto']  "
                                    style={{
                                        fontSize: scaleFont(12)
                                    }}>{networkSpeed}
                                </Text>
                            </View>

                            <TouchableOpacity className="w-6 " onPress={() =>
                                router.push({
                                    pathname: "/camera/setting", params: {
                                        ...params
                                    }
                                })
                            }>
                                <DotsIcon/>
                            </TouchableOpacity>
                        </View>
                    </SafeAreaView>


                    <VideoBox
                        key={videoKey}
                        ref={videoRef}
                        showHandleBtn={true}
                        streamUrl={Array.isArray(streamUrl) ? streamUrl[0] : streamUrl}
                        // streamUrl='https://threejs.org/examples/textures/pano.webm'
                        // streamUrl='https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/2minute-demo.mp4'
                    />
                    <View
                        className="z-10 relative w-full  bg-white rounded-bl-[20px] rounded-br-[20px] overflow-hidden">
                        <View className="flex-row items-center justify-around  h-full " style={{
                            height: scaleFont(80),
                                boxShadow: '0 6px 36px 0 rgba(198, 203, 220, 0.20)',
                                borderBottomRightRadius: scaleFont(20),
                                borderBottomLeftRadius: scaleFont(20),
                            }}>

                                {
                                    VideoHandleList.map((item, index) => (
                                    <View className=" flex-1 h-full items-center justify-center" key={index}>
                                        <TouchableOpacity className="p-4 " onPress={() => handleVideo(item)}>
                                            <View className="w-5 h-5 " style={{
                                                width: scaleFont(20),
                                                height: scaleFont(20),
                                            }}>
                                                {
                                                    item.id === 4 ? (showControlPanel ? item.iconA : item.icon) : (item.active ? item.iconA : item.icon)
                                                }
                                            </View>
                                        </TouchableOpacity>
                                    </View>
                                ))
                            }


                        </View>
                        {
                            showControlPanel ? <Pressable className='absolute w-full '
                                                          onPress={() => setShowControlPanel(false)} style={{
                                top: scaleFont(60),
                                height: scaleFont(800),
                                backgroundColor: 'rgba(0,0,0,0.3)',
                            }}>

                                <Pressable onPress={(e) => e.stopPropagation()}
                                           className='items-center justify-center' style={{
                                    backgroundColor: '#fff',
                                    height: scaleFont(344),
                                    borderBottomRightRadius: scaleFont(34),
                                    borderBottomLeftRadius: scaleFont(34),
                                }}>
                                    <View className="relative items-center justify-center"
                                          style={{width: area, height: area}}>
                                        {/* 圆盘底板 */}
                                        <View
                                            style={{
                                                width: area,
                                                height: area,
                                                backgroundColor: bgColor,
                                                borderRadius: area / 2,
                                            }}
                                            pointerEvents="none"
                                        />

                                        {/* 四个小圆点 */}
                                        <View style={{
                                            position: 'absolute',
                                            top: scaleFont(26),
                                            left: area / 2 - dotSize / 2,
                                            width: dotSize,
                                            height: dotSize,
                                            backgroundColor: dotColor,
                                            borderRadius: dotSize / 2,
                                        }} pointerEvents="none"/>
                                        <View style={{
                                            position: 'absolute',
                                            bottom: scaleFont(26),
                                            left: area / 2 - dotSize / 2,
                                            width: dotSize,
                                            height: dotSize,
                                            backgroundColor: dotColor,
                                            borderRadius: dotSize / 2,
                                        }} pointerEvents="none"/>
                                        <View style={{
                                            position: 'absolute',
                                            left: scaleFont(26),
                                            top: area / 2 - dotSize / 2,
                                            width: dotSize,
                                            height: dotSize,
                                            backgroundColor: dotColor,
                                            borderRadius: dotSize / 2,
                                        }} pointerEvents="none"/>
                                        <View style={{
                                            position: 'absolute',
                                            right: scaleFont(26),
                                            top: area / 2 - dotSize / 2,
                                            width: dotSize,
                                            height: dotSize,
                                            backgroundColor: dotColor,
                                            borderRadius: dotSize / 2,
                                        }} pointerEvents="none"/>

                                        {/* 触控区域（隐藏，仅用于交互） */}
                                        <TouchableOpacity
                                            activeOpacity={1}
                                            onPressIn={() => startMove('up')}
                                            onPressOut={stopMove}
                                            style={{
                                                position: 'absolute',
                                                top: scaleFont(8),
                                                left: area / 2 - edgeTouch / 2,
                                                width: edgeTouch,
                                                height: edgeTouch,
                                                backgroundColor: 'transparent',
                                            }}
                                        />
                                        <TouchableOpacity
                                            activeOpacity={1}
                                            onPressIn={() => startMove('down')}
                                            onPressOut={stopMove}
                                            style={{
                                                position: 'absolute',
                                                bottom: scaleFont(8),
                                                left: area / 2 - edgeTouch / 2,
                                                width: edgeTouch,
                                                height: edgeTouch,
                                                backgroundColor: 'transparent',
                                            }}
                                        />
                                        <TouchableOpacity
                                            activeOpacity={1}
                                            onPressIn={() => startMove('left')}
                                            onPressOut={stopMove}
                                            style={{
                                                position: 'absolute',
                                                left: scaleFont(8),
                                                top: area / 2 - edgeTouch / 2,
                                                width: edgeTouch,
                                                height: edgeTouch,
                                                backgroundColor: 'transparent',
                                            }}
                                        />
                                        <TouchableOpacity
                                            activeOpacity={1}
                                            onPressIn={() => startMove('right')}
                                            onPressOut={stopMove}
                                            style={{
                                                position: 'absolute',
                                                right: scaleFont(8),
                                                top: area / 2 - edgeTouch / 2,
                                                width: edgeTouch,
                                                height: edgeTouch,
                                                backgroundColor: 'transparent',
                                            }}
                                        />
                                        <TouchableOpacity
                                            activeOpacity={0.8}
                                            onPress={onCenterPress}
                                            style={{
                                                position: 'absolute',
                                                left: area / 2 - scaleFont(40) / 2,
                                                top: area / 2 - scaleFont(40) / 2,
                                                width: scaleFont(40),
                                                height: scaleFont(40),
                                                borderRadius: scaleFont(20),
                                                backgroundColor: 'transparent',
                                            }}
                                        />
                                    </View>
                                </Pressable>


                            </Pressable> : null
                        }

                    </View>


                </View>
            <ScrollView
                className='bg-white'
                showsVerticalScrollIndicator={false}
                showsHorizontalScrollIndicator={false}
            >
                {/*<View className=''>*/}

                <View className="" style={{
                    paddingLeft: scaleFont(20),
                    paddingRight: scaleFont(20),
                    marginBottom: scaleFont(8),
                    marginTop: scaleFont(12)
                }}>
                    <View className=" overflow-hidden" style={{
                        borderColor: "#f9fafb",
                        boxShadow: '0 6px 36px rgba(198, 203, 220, 0.20)',
                            borderRadius: scaleFont(20)

                    }}>
                        <View className="w-full bg-white overflow-hidden" style={{
                            height: scaleFont(160),
                            padding: scaleFont(16),
                        }}>

                            <TouchableOpacity onPress={() => router.push('/camera/EventPlayBack')}
                                              className="w-full flex-row items-center justify-between">
                                <Text
                                    className="justify-center text-gray-900 text-base font-bold font-['Roboto']  "
                                    style={{
                                        fontSize: scaleFont(15)
                                    }}>Event
                                    Playback
                                </Text>

                                <View style={{
                                    width: scaleFont(14),
                                    height: scaleFont(14),
                                }}>
                                    <SvgXml xml='<svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M5.2207 2.38012L9.02404 6.18345C9.4732 6.63262 9.4732 7.36762 9.02404 7.81678L5.2207 11.6201" stroke="#94A3B8" stroke-width="1.6" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>' width="100%" height="100%"/>
                                </View>

                            </TouchableOpacity>

                            <View className=" flex-row  w-full " style={{
                                marginTop: scaleFont(14),
                                gap: scaleFont(16)
                            }}>

                                {
                                    eventList.map((item, index) => (
                                        <View className="felx-1 " key={index} style={{
                                            flex: 1,
                                            maxWidth: '33.3%'
                                        }}>
                                            <View
                                                className="w-full bg-gray-200 rounded-[8px] overflow-hidden relative"
                                                style={{
                                                    height: scaleFont(48)
                                                }}>
                                                <Image size="none" alt="img" className="w-full h-full"
                                                       source={item.img}></Image>
                                                <Text
                                                    className="justify-center text-white text-[10px] font-bold font-['Roboto'] absolute bottom-2 left-2  ">00:09
                                                </Text>
                                            </View>
                                            <Text
                                                className="w-full justify-center text-gray-900 text-xs font-normal font-['Roboto']  mt-2 "
                                                numberOfLines={1} style={{
                                                fontSize: scaleFont(12),
                                                marginTop: scaleFont(8),
                                            }}>
                                                {item.name}
                                            </Text>
                                            <Text
                                                className="justify-center text-slate-400 text-xs font-normal font-['Roboto']  mt-1"
                                                style={{
                                                    fontSize: scaleFont(11)
                                                }}>{item.time}
                                            </Text>
                                        </View>
                                    ))
                                }
                            </View>


                        </View>
                    </View>
                </View>

                <View className=" flex-row flex-wrap items-center justify-between w-100vw" style={{
                    paddingLeft: scaleFont(20),
                    paddingRight: scaleFont(20),
                }}>
                    <View className=" flex-row flex-wrap items-center justify-between" style={{width:scaleFont(335)}}>

                    {
                        handleList.map((item, index) => (
                            <TouchableOpacity
                                key={index}
                                onPress={() => linkTo(item)}
                                className="flex-row w-40 border bg-white rounded-[10px] items-center  mb-3 pl-4 overflow-hidden"
                                style={{
                                    width: scaleFont(160),
                                    height: scaleFont(14, 4),
                                    gap: scaleFont(16),
                                    borderColor: "#f9fafb",
                                    boxShadow: '0 4px 24px 0 rgba(198, 203, 220, 0.20)'
                                }}>

                                <View style={{
                                    width: item.width,
                                    height: item.height,
                                }}>
                                    {
                                        item.icon
                                    }
                                </View>

                                <Text
                                    className="justify-center text-gray-900  font-bold font-['Roboto']  "
                                    style={{
                                        fontSize: scaleFont(12)
                                    }}>
                                    {item.name}
                                </Text>
                            </TouchableOpacity>
                        ))
                    }
                    </View>


                </View>
                <View style={{
                    height: scaleFont(100)
                }}>

                </View>
                {/*</View>*/}

            </ScrollView>
            <Drawer
                isOpen={ControlPanelPopup}
                size="none"
                anchor="bottom"
                onClose={() => {
                    setControlPanelPopup(false);
                }}
            >
                <DrawerBackdrop className=""/>
                <DrawerContent className="rounded-t-lg pt-0 py-0 " style={{
                    borderTopLeftRadius: 24,
                    borderTopRightRadius: 24,
                }}>
                    <DrawerBody className="px-0 py-0 bg-white pt-0">
                        <View className="items-center justify-center">
                            <Box data-layer="Divider" className="Divider w-10 h-1.5 bg-gray-200 rounded-full " style={{
                                width: scaleFont(40),
                                height: scaleFont(1.5, 4),
                            }}></Box>
                            <Text
                                className="text-center justify-start text-gray-900  font-bold font-['Roboto'] leading-7"
                                style={{
                                    fontSize: scaleFont(16),
                                    marginTop: scaleFont(20)
                                }}>Control
                                Panel
                            </Text>
                            <View className="flex-row items-center justify-between w-full" style={{
                                marginTop: scaleFont(30)
                            }}>
                                <Text
                                    className="justify-start text-gray-900 text-sm font-bold font-['Roboto'] "
                                    style={{
                                        fontSize: scaleFont(14)
                                    }}>Show mulit views
                                </Text>
                                <TouchableOpacity onPress={() => setSelectDeal(!selectDeal)}
                                                  className="w-5 h-5"
                                                  style={{
                                                      width: scaleFont(20),
                                                      height: scaleFont(20)
                                                  }}
                                >
                                    {selectDeal ? <SelectIcon/> : <NoSelectIcon/>}
                                </TouchableOpacity>

                            </View>
                            <View className='w-full flex-row items-center justify-between' style={{
                                marginTop: scaleFont(30),
                                marginBottom: scaleFont(14)
                            }}>
                                <Text
                                    className="justify-center text-slate-500 text-sm font-medium font-['Roboto'] leading-tight tracking-tight" style={{fontSize:scaleFont(14)}}>Rotation:
                                </Text>


                            </View>
                            <View className="flex-row items-center w-full" style={{
                                marginBottom: scaleFont(30)
                            }}>
                                {
                                    RotationList.map((item, index) => (
                                        <View className="flex-row items-center flex-1" key={index}>
                                            <TouchableOpacity
                                                onPress={() => {
                                                    cutRotation(item, index)
                                                }}
                                                className="w-5 h-5"
                                                style={{
                                                    width: scaleFont(20),
                                                    height: scaleFont(20),
                                                    marginRight: scaleFont(10)
                                                }}
                                            >
                                                {item.selected ? <SelectIcon2/> : <NoSelectIcon/>}
                                            </TouchableOpacity>
                                            <Text
                                                className="justify-start text-gray-900 text-sm font-medium font-['Roboto'] leading-tight" style={{fontSize:scaleFont(14)}}>
                                                {item.name}
                                            </Text>
                                        </View>
                                    ))

                                }

                            </View>

                            <View className='w-full flex-row items-center justify-between'>
                                <Text
                                    className=" justify-start text-gray-900 text-sm font-bold font-['Roboto'] leading-tight"
                                    style={{
                                        marginRight: scaleFont(16),
                                        fontSize: scaleFont(14),
                                        width: scaleFont(60)
                                    }}>Speed:
                                </Text>
                                <View className='w-[50%]'>
                                    <Slider
                                        defaultValue={30}
                                        size="md"
                                        orientation="horizontal"
                                        isDisabled={false}
                                        isReversed={false}
                                        className="w-[90%]  left-0 right-0"
                                        sliderTrackHeight={scaleFont(4)}
                                    >
                                        <SliderTrack style={{
                                            backgroundColor: '#EFF2F7'
                                        }}>
                                            <SliderFilledTrack style={{
                                                backgroundColor: '#1e68fe'
                                            }}/>
                                        </SliderTrack>
                                        <SliderThumb style={{
                                            backgroundColor: '#1e68fe',
                                        }}/>
                                    </Slider>
                                </View>
                                <Text
                                    className="justify-center text-right  text-slate-500  font-bold font-['Roboto'] leading-tight tracking-tight"
                                    style={{
                                        fontSize: scaleFont(14),
                                        color: "#64748B",
                                        width: scaleFont(90)
                                    }}>5
                                </Text>
                            </View>

                            <View className='w-full flex-row items-center justify-between ' style={{
                                marginTop: scaleFont(30),

                            }}>
                                <Text
                                    className="justify-start text-gray-900 text-sm font-bold font-['Roboto'] leading-tight"
                                    style={{
                                        marginRight: scaleFont(16),
                                        fontSize: scaleFont(14),
                                        width: scaleFont(60)

                                    }}>Parallel:
                                </Text>
                                <View className='w-[50%] '>
                                    <Slider
                                        defaultValue={30}
                                        size="md"
                                        orientation="horizontal"
                                        isDisabled={false}
                                        isReversed={false}
                                        className="w-[90%]  left-0 right-0"
                                        sliderTrackHeight={scaleFont(4)}
                                    >
                                        <SliderTrack style={{
                                            backgroundColor: '#EFF2F7'

                                        }}>
                                            <SliderFilledTrack style={{
                                                backgroundColor: '#1e68fe'
                                            }}/>
                                        </SliderTrack>
                                        <SliderThumb style={{
                                            backgroundColor: '#1e68fe',
                                        }}/>
                                    </Slider>
                                </View>
                                <Text
                                    className="justify-center text-right  text-slate-500  font-bold font-['Roboto'] leading-tight tracking-tight"
                                    style={{
                                        fontSize: scaleFont(14),
                                        color: "#64748B",
                                        width: scaleFont(90)
                                    }}>-180° ~ 180°
                                </Text>
                            </View>

                            <View className='w-full flex-row items-center justify-between' style={{
                                marginTop: scaleFont(30),
                            }}>
                                <Text
                                    className="justify-start text-gray-900 text-sm font-bold font-['Roboto'] leading-tight"
                                    style={{
                                        marginRight: scaleFont(16),
                                        fontSize: scaleFont(14),
                                        width: scaleFont(60)


                                    }}>Vertical:
                                </Text>
                                <View className='w-[50%] '>
                                    <Slider
                                        defaultValue={30}
                                        size="md"
                                        orientation="horizontal"
                                        isDisabled={false}
                                        isReversed={false}
                                        className="w-[90%]  left-0 right-0"
                                        sliderTrackHeight={scaleFont(4)}
                                    >
                                        <SliderTrack style={{
                                            backgroundColor: '#EFF2F7'
                                        }}>
                                            <SliderFilledTrack style={{
                                                backgroundColor: '#1e68fe'
                                            }}/>
                                        </SliderTrack>
                                        <SliderThumb style={{
                                            backgroundColor: '#1e68fe',
                                        }}/>
                                    </Slider>
                                </View>
                                <Text
                                    className="justify-center text-right text-slate-500  font-bold font-['Roboto'] leading-tight tracking-tight"
                                    style={{
                                        fontSize: scaleFont(14),
                                        color: "#64748B",
                                        width: scaleFont(90)
                                    }}>0° ~ 45°
                                </Text>
                            </View>
                            <View className="  w-full  flex-row items-center justify-center" style={{
                                gap: scaleFont(26),
                                marginTop: scaleFont(50)
                            }}>
                                <TouchableOpacity
                                    onPress={() => {
                                        setControlPanelPopup(false);
                                    }}
                                    className="  relative bg-slate-100 rounded-[48px] items-center justify-center"
                                    style={[styles.bottomBtn]}>
                                    <Text
                                        className="text-center justify-center text-gray-900 text-base font-medium font-['Roboto'] " style={{fontSize:scaleFont(16),color:'#121A26'}}
                                    >Reset Pos
                                    </Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    onPress={() => {
                                        setControlPanelPopup(false);
                                    }}
                                    className="  relative bg-gray-900 rounded-[48px] items-center justify-center"
                                    style={[styles.bottomBtn]}>
                                    <Text
                                        className="text-center justify-center text-white text-base font-medium font-['Roboto'] " style={{fontSize:scaleFont(16)}}
                                    >Save Pos
                                    </Text>
                                </TouchableOpacity>
                            </View>

                        </View>
                    </DrawerBody>
                </DrawerContent>
            </Drawer>
        </>
    );
};

export default LiveDetail;
const styles = StyleSheet.create({
    videoPreview: {
        width: '100%',
        height: 221,
    },
    bottomBtn: {
        width: scaleFont(36, 4),
        height: scaleFont(11, 4),
    }
});
