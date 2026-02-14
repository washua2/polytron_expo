import React, {useState, useCallback, useMemo} from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    Platform, SafeAreaView,
    Animated,
} from 'react-native';
import {Image} from "@/components/ui/image";
import {router} from "expo-router";
import SetIcon from "@/assets/images/tab3/SetIcon";
import EmailIcon from "@/assets/images/tab3/EmailIcon";
import RightArrowBlue from "@/assets/images/tab3/RightArrowBlue";
import {scaleFont} from "@/styles/common";
import {back} from "@/utils";
import {LinearGradient} from 'expo-linear-gradient';
import {SvgXml} from "react-native-svg";
import CheckIcon from "@/assets/images/tab1/CheckIcon";
import Constants from "expo-constants";
import { debounce, throttle } from '@/utils/debounceThrottle';

// 优化的通知项组件
const NotificationItem = React.memo(({ item, currentTab }: { 
    item: { 
        id: number; 
        read: boolean; 
        deviceName: string;
        deviceId: string;
        location: string;
        message: string;
        time: string;
        type: string;
    }, 
    currentTab: number 
}) => {
    return (
        <TouchableOpacity className=" flex-row items-center justify-between" style={styles.notificationItem}>
            <View className="flex-row " style={{
                gap: scaleFont(18)
            }}>
                <View className="w-12 h-12 bg-slate-50 rounded-xl items-center justify-center" style={styles.iconContainer}>
                    {currentTab === 1 ? 
                        <Image className="w-[26px] h-[26px]" size="none" style={{
                            width: scaleFont(26),
                            height: scaleFont(26),
                        }} source={require('@/assets/images/temp/img_1.png')} alt="img"/> :
                        <View style={{
                            width: scaleFont(26),
                            height: scaleFont(26),
                        }}>
                            <EmailIcon/>
                        </View>
                    }
                    {!item.read && (
                        <View className="absolute w-2 h-2 bg-red-500 rounded-full" style={styles.redDot}></View>
                    )}
                </View>
                <View>
                    <Text
                        className="justify-center font-medium font-['Roboto'] leading-normal tracking-tight" style={{
                        fontSize: scaleFont(16),
                        color: '#121A26'
                    }}>{item.deviceName}
                    </Text>
                    <Text
                        className="justify-center text-slate-500 text-xs font-normal font-['Roboto']  tracking-tight" style={{
                        fontSize: scaleFont(12)
                    }}>
                        {item.deviceId} | {item.location}
                    </Text>
                    <Text
                        className="justify-center text-gray-900 text-sm font-normal font-['Roboto'] leading-tight tracking-tight" style={{
                        color:'#121A26',
                        fontSize: scaleFont(14),
                        marginTop: scaleFont(4)
                    }}>{item.message}
                    </Text>
                </View>
            </View>
            <View className="h-full">
                <Text
                    className="justify-center text-slate-500  font-normal font-['Roboto']  " style={{
                    fontSize: scaleFont(12),
                    marginTop: scaleFont(6)
                }}>{item.time}
                </Text>
            </View>
        </TouchableOpacity>
    );
});

export default function PageView() {

    const [currentTab, setCurrentTab] = useState(1);
    const [showManage, setShowManage] = useState(false);
    const [selectedScene, setSelectedScene] = useState('All Scenes');
    const [dropdownAnimation] = useState(new Animated.Value(0));


    // 确认按钮点击
    const handleConfirm = useCallback(() => {
    }, []);

    // 节流设置页面跳转 - 500ms 间隔
    const throttledGoSet = useMemo(
        () => throttle(() => {
            router.push('/message/NotificationSettings');
        }, 500),
        []
    );

    const goSet = useCallback(() => {
        throttledGoSet();
    }, [throttledGoSet]);

    // 节流标签切换 - 200ms 间隔
    const throttledTabChange = useMemo(
        () => throttle((tab: number) => {
            setCurrentTab(tab);
        }, 200),
        []
    );

    const handleTabChange = useCallback((tab: number) => {
        throttledTabChange(tab);
    }, [throttledTabChange]);

    // 节流管理切换 - 300ms 间隔
    const throttledManageToggle = useMemo(
        () => throttle(() => {
            setShowManage(prev => {
                const newShowManage = !prev;
                // 添加动画效果
                Animated.timing(dropdownAnimation, {
                    toValue: newShowManage ? 1 : 0,
                    duration: 200,
                    useNativeDriver: true,
                }).start();
                return newShowManage;
            });
        }, 300),
        [dropdownAnimation]
    );

    const handleManageToggle = useCallback(() => {
        throttledManageToggle();
    }, [throttledManageToggle]);

    // 处理场景选择
    const handleSceneSelect = useCallback((scene: string) => {
        setSelectedScene(scene);
        setShowManage(false);
        // 关闭动画
        Animated.timing(dropdownAnimation, {
            toValue: 0,
            duration: 200,
            useNativeDriver: true,
        }).start();
    }, [dropdownAnimation]);

    // 点击外部关闭下拉菜单
    const handleOutsideClick = useCallback(() => {
        if (showManage) {
            setShowManage(false);
            // 关闭动画
            Animated.timing(dropdownAnimation, {
                toValue: 0,
                duration: 200,
                useNativeDriver: true,
            }).start();
        }
    }, [showManage, dropdownAnimation]);

    // 优化样式常量
    const gradientColors = useMemo(() => ['#ffffff', '#f6f7fa'] as const, []);
    const gradientStart = useMemo(() => ({x: 0, y: 0}), []);
    const gradientEnd = useMemo(() => ({x: 0, y: 1}), []);

    // 通知数据（包含已读状态）
    const [notificationData, setNotificationData] = useState([
        { 
            id: 1, 
            read: false, 
            deviceName: "RAIDEN",
            deviceId: "hid92356590",
            location: "Office Area",
            message: "Motion detected at 19:52",
            time: "19:52",
            type: "motion"
        },
        { 
            id: 2, 
            read: true, 
            deviceName: "CAMERA-01",
            deviceId: "hid84739201",
            location: "Living Room",
            message: "Person detected at 14:23",
            time: "14:23",
            type: "person"
        },
        { 
            id: 3, 
            read: false, 
            deviceName: "SECURITY-02",
            deviceId: "hid45678912",
            location: "Front Door",
            message: "Door opened at 08:15",
            time: "08:15",
            type: "door"
        },
    ]);
    const [sysNotificationData, setSysNotificationData] = useState([
        {
            id: 1,
            read: false,
            deviceName: "RAIDEN",
            deviceId: "hid92356590",
            location: "Office Area",
            message: "Motion detected at 19:52",
            time: "19:52",
            title: "System Notification",
            desc: 'You have obtained the administrator permission for VIZZlO Group and ...'
        },
    ]);

    // 全部标记为已读 - 300ms 节流
    const throttledMarkAllRead = useMemo(
        () => throttle(() => {
            setNotificationData(prev => prev.map(n => ({ ...n, read: true })));
        }, 300),
        []
    );

    const handleAllRead = useCallback(() => {
        throttledMarkAllRead();
    }, [throttledMarkAllRead]);
    const sceneOptions = useMemo(() => ['All Scenes', 'VIZZl0 Group', 'Apple Inc'], []);

    return (
        <>
            <LinearGradient
                colors={gradientColors}
                start={gradientStart}
                end={gradientEnd}
                className="h-full "
            >
                {/*<TouchableOpacity */}
                {/*    activeOpacity={1} */}
                {/*    onPress={handleOutsideClick}*/}
                {/*    className="absolute top-0 left-0 bottom-0 right-0 w-[100vw] h-[100vh] z-0"*/}
                {/*/>*/}
                <View className=" w-full z-1 h-full ">
                    <SafeAreaView style={{
                        paddingTop: Platform.OS === 'android' ? Constants.statusBarHeight : 0,
                        backgroundColor: 'transparent'
                        // backgroundColor: '#f7f9fb'
                    }}>
                    </SafeAreaView>
                    <View className=" flex-row items-center justify-between w-100vw h-14 pl-6 pr-6">
                        <View className="w-6" style={{
                            width: scaleFont(40),
                            height: scaleFont(40),
                        }}></View>
                        <Text className=" text-center justify-center font-bold font-['Roboto']"
                              style={styles.headerTitle}>
                            Message
                        </Text>
                        <TouchableOpacity onPress={goSet} className="w-6" style={styles.headerButton}>
                            <SetIcon/>
                        </TouchableOpacity>
                    </View>
                    <View className="h-full w-full  pb-5" >

                        <View className="relative h-full" style={{
                            paddingLeft: scaleFont(20),
                            paddingRight: scaleFont(20),
                        }}>
                            {/* {
                                currentTab === 1 && (
                                    <View className="flex-row items-center justify-between" style={{
                                        backgroundColor: '#EBF3FF',
                                        height: scaleFont(70),
                                        borderRadius: scaleFont(20),
                                        paddingLeft: scaleFont(16),
                                        paddingRight: scaleFont(16),
                                        marginTop: scaleFont(16)
                                    }}>

                                        <View>
                                            <Text style={styles.cardTxt}>
                                                Enable the permission for POLYTRON
                                            </Text>
                                            <Text style={styles.cardTxt}>
                                                notification to receive notification immediately.
                                            </Text>
                                        </View>

                                        <View style={{
                                            width: scaleFont(16),
                                            height: scaleFont(16)
                                        }}>
                                            <RightArrowBlue></RightArrowBlue>
                                        </View>
                                    </View>
                                )
                            } */}
                            <View className="flex-row items-center justify-around " style={{
                                marginTop: scaleFont(6)
                            }}>
                                <TouchableOpacity onPress={() => handleTabChange(1)}
                                                  className="items-center justify-center" style={styles.tabButton}>
                                    <Text style={{
                                        fontSize: scaleFont(16),
                                        fontWeight: currentTab == 1 ? 'bold' : "400",
                                        color: currentTab == 1 ? '#121A26' : "#64748B"
                                    }}>
                                        Alarm Message
                                    </Text>
                                    {
                                        currentTab == 1 && (
                                            <View className="absolute" style={{
                                                backgroundColor: "#0065FD",
                                                height: scaleFont(2),
                                                width: scaleFont(115),
                                                borderRadius: 10,
                                                bottom: 0
                                            }}>

                                            </View>
                                        )
                                    }

                                </TouchableOpacity>
                                <TouchableOpacity onPress={() => handleTabChange(2)}
                                                  className="items-center justify-center" style={styles.tabButton}>
                                    <Text style={{
                                        fontSize: scaleFont(16),
                                        fontWeight: currentTab == 2 ? 'bold' : "400",
                                        color: currentTab == 2 ? '#121A26' : "#64748B"
                                    }}>
                                        System Notification
                                    </Text>
                                    {
                                        currentTab == 2 && (
                                            <View className="absolute" style={{
                                                backgroundColor: "#0065FD",
                                                height: scaleFont(2),
                                                width: '100%',
                                                borderRadius: 10,
                                                bottom: 0
                                            }}>

                                            </View>
                                        )
                                    }
                                </TouchableOpacity>
                            </View>

                            <View className="flex-row items-center justify-between" style={{
                                marginTop: scaleFont(28),
                                zIndex: 8
                            }}>

                                <TouchableOpacity onPress={handleManageToggle} className="flex-row items-center justify-center relative" style={styles.manageButton}>
                                    <Text className="font-bold" style={{
                                        fontSize: scaleFont(16)
                                    }}>{selectedScene}</Text>
                                    <View style={{
                                        width: scaleFont(9),
                                        height: scaleFont(6),
                                        marginTop: scaleFont(4),
                                        marginLeft: scaleFont(4)
                                    }}>
                                        <SvgXml xml='<svg width="9" height="6" viewBox="0 0 9 6" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M3.71679 5.01341C4.11715 5.51774 4.88285 5.51774 5.28321 5.01341L7.9757 1.62176C8.49596 0.966397 8.02925 0 7.19249 0H1.80751C0.970755 0 0.504042 0.966398 1.0243 1.62176L3.71679 5.01341Z" fill="#121A26"/>
</svg>' width="100%" height="100%"/>
                                    </View>

                                    {
                                        showManage && (
                                            <Animated.View
                                                className="absolute  w-52 bg-white rounded-2xl overflow-hidden "
                                                style={{
                                                    width: scaleFont(213),
                                                    top: scaleFont(30),
                                                    left: 0,
                                                    backgroundColor: '#fff',
                                                    zIndex: 99,
                                                    opacity: dropdownAnimation,
                                                    boxShadow: '0 6px 30px 0 rgba(103, 107, 121, 0.25)'
                                                }}>

                                                {
                                                    sceneOptions.map((item, index) => {
                                                        const isSelected = item === selectedScene;
                                                        return (
                                                            <TouchableOpacity 
                                                                key={index} 
                                                                onPress={() => handleSceneSelect(item)}
                                                                className="flex-row items-center justify-between "
                                                                style={{
                                                                    height: scaleFont(54),
                                                                    paddingLeft: scaleFont(16),
                                                                    paddingRight: scaleFont(16),
                                                                    backgroundColor: isSelected ? "#f9fafb" : "#fff",
                                                                }}
                                                            >
                                                                <Text
                                                                    className="justify-start text-slate-500  font-bold font-['Roboto'] "
                                                                    style={{
                                                                        color: isSelected ? "#0066FF" : "#64748B",
                                                                        fontWeight: isSelected ? "bold" : "400",
                                                                        fontSize: scaleFont(16),
                                                                    }}>
                                                                    {item}
                                                                </Text>
                                                                <View style={{
                                                                    width: scaleFont(16),
                                                                    height: scaleFont(16)
                                                                }}>
                                                                    {isSelected ? <CheckIcon/> : null}
                                                                </View>
                                                            </TouchableOpacity>
                                                        )
                                                    })
                                                }

                                            </Animated.View>
                                        )
                                    }
                                </TouchableOpacity>
                                <TouchableOpacity onPress={handleAllRead} className="items-center justify-center rounded-full" style={{
                                    width: scaleFont(74),
                                    height: scaleFont(28),
                                    // backgroundColor: currentTab==2?'#ebf3ff':'#f7f9fb'
                                    backgroundColor: '#f7f9fb'
                                }}>
                                    <Text className="font-bold" style={{
                                        fontSize: scaleFont(12),
                                        // color: currentTab==2?'#0065FD':'#64748B'
                                        color: '#64748B'
                                    }}>All Read</Text>
                                </TouchableOpacity>

                            </View>


                            <ScrollView className="" style={styles.notificationContainer} showsVerticalScrollIndicator={false}
                                        showsHorizontalScrollIndicator={false}>
                                <View className='' style={{
                                    marginBottom: scaleFont(240)
                                }}>
                                    {notificationData.map((item) => (
                                        <NotificationItem
                                            key={item.id}
                                            item={item}
                                            currentTab={currentTab}
                                        />
                                    ))}
                                </View>
                            </ScrollView>

                        </View>
                    </View>
                </View>
            </LinearGradient>
        </>

    );
};


const styles = StyleSheet.create({
    headerTitle: {
        fontSize: scaleFont(18),
        color: '#121A26'
    },
    cardTxt: {
        fontSize: scaleFont(12),
        color: '#0065FD'
    },
    tabText: {
        fontSize: scaleFont(16),
        color: '#64748B'
    },
    // 优化后的样式
    headerButton: {
        width: scaleFont(40),
        height: scaleFont(40),
    },
    tabButton: {
        height: scaleFont(40),
    },
    manageButton: {
        height: scaleFont(24),
    },
    notificationContainer: {
        marginTop: scaleFont(18)
    },
    dropdownContainer: {
        width: scaleFont(213),
        top: scaleFont(30),
        left: 0,
        backgroundColor: '#fff',
        zIndex: 99
    },
    dropdownItem: {
        height: scaleFont(54),
        paddingLeft: scaleFont(16),
        paddingRight: scaleFont(16),
    },
    notificationItem: {
        height: scaleFont(66),
        marginBottom: scaleFont(20)
    },
    iconContainer: {
        backgroundColor: '#f7f9fb',
        width: scaleFont(50),
        height: scaleFont(50),
    },
    redDot: {
        backgroundColor: '#F43F31',
        right: 0,
        top: 0,
        width: scaleFont(8),
        height: scaleFont(8),
    }
});