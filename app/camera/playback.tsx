import React, {useMemo, useState, useRef, useCallback} from "react";
import {
    View,
    Text,
    TouchableOpacity,
    ScrollView, Platform,
    FlatList, SafeAreaView,Dimensions
} from 'react-native';

import {scaleFont} from "@/styles/common";
import TimeLine from "@/components/common/TimeLine";
import {router} from "expo-router";

import LeftArrowa from "@/assets/images/playBack/leftArrowa";
import RightArrowa from "@/assets/images/playBack/rightArrowa";

import TimeLeftArrowa from "@/assets/images/timeLine/TimeLeftArrowa";
import TimeRightArrow from "@/assets/images/timeLine/TimeRightArrow";
import Constants from "expo-constants";
import {Box} from "@/components/ui/box";
import BackIcon from "@/assets/icons/BackIcon";
import VideoPlayer from "@/components/common/VideoPlayer";
import DatePickerModal from "@/components/common/DatePickerModal";
import dayjs from "dayjs";

export default function ElementEventPlayback() {

    const [showShareDrawer, setShowShareDrawer] = useState(false);
    const [visible, setVisible] = useState(false);
    const [selectedDate, setSelectedDate] = useState<string>(dayjs().format('YYYY-MM-DD'));
    // download del
    const [handleType, setHandleType] = useState('')

    const [screenshot, setScreenshot] = useState<any>('')
    const [currentNav, setCurrentNav] = useState(0)
    const navList = [
        {
            name: 'Cloud',
            title: 'All Videos'
        },
        {
            name: 'SD card'
        }
    ]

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
        setScreenshot(require('@/assets/images/temp/img_7.png'))

        setTimeout(() => {
            setScreenshot('')
        }, 3000)
    }

    // timeline <-> video linking state
    const startHour = 0.5;
    const endHour = 24;
    const pixelsPerMinute = 4;
    const [timelineMinutes, setTimelineMinutes] = useState<number | undefined>(90);
    const [videoSeconds, setVideoSeconds] = useState<number | undefined>(timelineMinutes ? timelineMinutes * 60 : undefined);
    
    // 性能优化：防抖和节流相关
    const timelineChangeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const lastVideoProgressRef = useRef<number>(0);
    const isUserInteractingRef = useRef<boolean>(false);
    const videoProgressThrottleRef = useRef<number>(0);
    const screenWidth = Dimensions.get('window').width;

    // 优化时间轴变化处理 - 添加防抖
    const handleTimelineChange = useCallback((mins: number) => {
        isUserInteractingRef.current = true;

        // 清除之前的防抖定时器
        if (timelineChangeTimeoutRef.current) {
            clearTimeout(timelineChangeTimeoutRef.current);
        }
        console.log(333,mins)
        //
        // // 立即更新UI状态
        setTimelineMinutes(mins);
        //
        // // 防抖处理视频跳转，避免频繁操作
        timelineChangeTimeoutRef.current = setTimeout(() => {
            const newVideoSeconds = mins-16;
            setVideoSeconds(newVideoSeconds);
            isUserInteractingRef.current = false;
        }, 100); // 100ms 防抖
    }, []);

    // 优化视频进度处理 - 添加节流和条件判断
    const handleVideoProgress = useCallback((sec: number) => {
        const now = Date.now();
        
        // 节流处理：每500ms最多更新一次时间轴
        if (now - videoProgressThrottleRef.current < 500) {
            return;
        }
        
        // 如果用户正在操作时间轴，不更新
        if (isUserInteractingRef.current) {
            return;
        }
        
        // 检查时间差异，避免微小变化导致的不必要更新
        const timeDiff = Math.abs(sec - lastVideoProgressRef.current);
        if (timeDiff < 1) { // 1秒阈值
            return;
        }
        
        videoProgressThrottleRef.current = now;
        lastVideoProgressRef.current = sec;
        
        // 更新时间轴位置
        const newTimelineMinutes = sec;
        setTimelineMinutes(newTimelineMinutes);
    }, []);

    // 清理定时器
    React.useEffect(() => {
        return () => {
            if (timelineChangeTimeoutRef.current) {
                clearTimeout(timelineChangeTimeoutRef.current);
            }
        };
    }, []);

    return (
        <>
            <View className="bg-white h-full">
                <SafeAreaView style={{
                    paddingTop: Platform.OS === 'android' ? Constants.statusBarHeight : 0,
                    backgroundColor: '#fff'
                }}>
                </SafeAreaView>
                <Box className="flex flex-row items-center justify-between w-100vw h-14 " style={{
                    paddingHorizontal: scaleFont(16),
                }}>
                    <TouchableOpacity onPress={() => router.back()}>
                        <BackIcon></BackIcon>
                    </TouchableOpacity>
                    <View className="flex-row items-center" style={{
                        gap: scaleFont(24),
                    }}>
                        {
                            navList.map((item, index) => {
                                return (
                                    <TouchableOpacity className="h-full items-center" key={index}
                                                      onPress={() => setCurrentNav(index)}>
                                        <Text data-layer=""
                                              className=" text-center justify-center text-gray-900 text-lg font-bold font-['Roboto']"
                                              style={{
                                                  justifyContent: 'center',
                                                  alignItems: 'center',
                                                  fontSize: scaleFont(18),
                                                  color: index === currentNav ? '#121A26' : '#64748B',
                                                  fontWeight: index === currentNav ? '700' : '400',
                                              }}>
                                            {item.name}
                                        </Text>
                                    </TouchableOpacity>
                                )
                            })
                        }
                    </View>

                    <Box className="w-6"></Box>
                </Box>
                <View className=" w-full z-1 relative  " style={{
                    height: scaleFont(221),
                    backgroundColor: "#000"
                }}>
                    <VideoPlayer
                        showHandleBtn={true}
                        showNowStr={false}
                        currentTimeSeconds={videoSeconds}
                        onProgress={handleVideoProgress}
                        enableTimelineSync={false}
                        onTimelineSync={handleVideoProgress}
                        timelineSyncThreshold={2} // 2秒阈值，减少频繁同步
                    />
                </View>

                <View className="flex-row items-center justify-between bg-white " style={{
                    padding: scaleFont(20),
                }}>
                    <TouchableOpacity className="rounded-full" style={{
                        width: scaleFont(24),
                        height: scaleFont(24),
                        backgroundColor: '#f5f6f8',
                    }}>
                        <LeftArrowa/>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() =>{
                        setVisible(true)
                    }}>
                        <Text
                            className="text-center justify-center text-gray-900  font-bold font-['Roboto']" style={{
                            fontSize: scaleFont(16),
                        }}>
                            {selectedDate ? ` ${selectedDate}` : 'Today'}
                        </Text>
                    </TouchableOpacity>


                    <TouchableOpacity className="rounded-full" style={{
                        width: scaleFont(24),
                        height: scaleFont(24),
                        backgroundColor: '#f5f6f8',
                    }}>
                        <RightArrowa/>
                    </TouchableOpacity>
                </View>

                <View className="w-full relative">
                    <TimeLine
                        startHour={startHour}
                        endHour={endHour}
                        pixelsPerMinute={pixelsPerMinute}
                        valueMinutes={timelineMinutes}
                        onChange={handleTimelineChange}
                    />
                    <View className="absolute " style={{
                        width: scaleFont(12),
                        height: scaleFont(12),
                        left: scaleFont(22),
                        bottom: scaleFont(20)
                    }}>
                        <TimeLeftArrowa></TimeLeftArrowa>
                    </View>
                    <View className="absolute " style={{
                        width: scaleFont(12),
                        height: scaleFont(12),
                        right: scaleFont(22),
                        bottom: scaleFont(20)
                    }}>
                        <TimeRightArrow></TimeRightArrow>
                    </View>
                </View>
                {/*<View className='flex-row items-center justify-end' style={{*/}
                {/*    gap: scaleFont(22),*/}
                {/*    padding: scaleFont(20),*/}
                {/*}}>*/}
                {/*    <TouchableOpacity>*/}
                {/*        <ShearIcon width={scaleFont(24)}/>*/}
                {/*    </TouchableOpacity>*/}
                {/*    <TouchableOpacity>*/}
                {/*        <DownIcon width={scaleFont(24)}/>*/}
                {/*    </TouchableOpacity>*/}
                {/*</View>*/}

                <View className="items-center justify-center flex-row absolute bottom-5 w-full">
                    <View
                        className="w-[90%]  p-2 bg-gray-900 rounded-[32px] inline-flex justify-center items-center gap-2.5"
                        style={{
                            height: scaleFont(56)
                        }}>
                        <Text
                            className="text-center justify-start text-white font-bold font-['Roboto']" style={{
                            fontSize: scaleFont(16),
                        }}>All
                            Playback Videos
                        </Text>
                    </View>
                </View>

            </View>
            <DatePickerModal
                visible={visible}
                value={selectedDate}
                onChange={(d) => setSelectedDate(d)}
                onCancel={() => setVisible(false)}
            />
        </>
    );
}
