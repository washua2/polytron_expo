import React, {useState, useCallback, useEffect} from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    ScrollView, StyleSheet, Vibration
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Image} from "@/components/ui/image";
import {router} from "expo-router";
import {scaleFont} from "@/styles/common";
import {back} from "@/utils";
import RightIcon from "@/assets/images/scene/RightIcon";
import CustomNavBar from "@/components/common/NavBar";
import XSwitch from "@/components/common/XSwitch";
import {debounce, throttle} from "@/utils/debounceThrottle";

const SelectPlatformView = () => {
    const [showDrawer, setShowDrawer] = useState(false);
    const [filter, setFilter] = useState('');

    // 独立的通知设置状态
    const [allowNotification, setAllowNotification] = useState(false);
    const [unreadIndicator, setUnreadIndicator] = useState(false);
    const [moreSettingsEnabled, setMoreSettingsEnabled] = useState(false);

    // 加载和错误状态
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [showSuccessMessage, setShowSuccessMessage] = useState(false);

    // 数据持久化相关常量
    const STORAGE_KEYS = {
        ALLOW_NOTIFICATION: 'camera_allow_notification',
        UNREAD_INDICATOR: 'camera_unread_indicator',
        MORE_SETTINGS: 'camera_more_settings'
    };

    // 加载保存的设置
    useEffect(() => {
        loadSettings();
    }, []);

    const loadSettings = async () => {
        try {
            setIsLoading(true);
            setError(null);
            
            const [allowNotificationValue, unreadIndicatorValue, moreSettingsValue] = await Promise.all([
                AsyncStorage.getItem(STORAGE_KEYS.ALLOW_NOTIFICATION),
                AsyncStorage.getItem(STORAGE_KEYS.UNREAD_INDICATOR),
                AsyncStorage.getItem(STORAGE_KEYS.MORE_SETTINGS)
            ]);

            setAllowNotification(allowNotificationValue === 'true');
            setUnreadIndicator(unreadIndicatorValue === 'true');
            setMoreSettingsEnabled(moreSettingsValue === 'true');
        } catch (error) {
            console.error('加载设置失败:', error);
            setError('加载设置失败，请重试');
        } finally {
            setIsLoading(false);
        }
    };

    const saveSettings = async (key: string, value: boolean) => {
        try {
            await AsyncStorage.setItem(key, value.toString());
            // 显示成功提示
            setShowSuccessMessage(true);
            setTimeout(() => setShowSuccessMessage(false), 2000);
        } catch (error) {
            console.error('保存设置失败:', error);
            setError('保存设置失败，请重试');
        }
    };

    // 防抖处理函数
    const debouncedHandleConfirm = useCallback(
        debounce(() => {
            setFilter('111')
            setShowDrawer(false)
        }, 300),
        []
    );

    const debouncedHandleReset = useCallback(
        debounce(() => {
            setFilter('')
            setShowDrawer(false)
        }, 300),
        []
    );

    const debouncedHandleNext = useCallback(
        debounce(() => {
            router.push('/room/setRoom4')
        }, 500),
        []
    );

    // 节流处理开关切换
    const throttledSetAllowNotification = useCallback(
        throttle((value: boolean) => {
            Vibration.vibrate(50); // 轻微震动反馈
            setAllowNotification(value);
            saveSettings(STORAGE_KEYS.ALLOW_NOTIFICATION, value);
        }, 200),
        []
    );

    const throttledSetUnreadIndicator = useCallback(
        throttle((value: boolean) => {
            Vibration.vibrate(50); // 轻微震动反馈
            setUnreadIndicator(value);
            saveSettings(STORAGE_KEYS.UNREAD_INDICATOR, value);
        }, 200),
        []
    );

    const throttledSetMoreSettings = useCallback(
        throttle((value: boolean) => {
            Vibration.vibrate(50); // 轻微震动反馈
            setMoreSettingsEnabled(value);
            saveSettings(STORAGE_KEYS.MORE_SETTINGS, value);
        }, 200),
        []
    );

    const handleConfirm = debouncedHandleConfirm;
    const handleReset = debouncedHandleReset;
    const handleNext = debouncedHandleNext;

    return (
        <View style={{
            backgroundColor: "#fff"
        }}>
            <CustomNavBar
                centerConfig={{
                    type: 'title',
                    title: 'Camera Notification',
                }}
                backgroundColor="#fff"
                titleStyle={{ color: '#000' }}

                leftConfig={ {
                    show: true
                }}
                showBorder={false}
                borderColor="#374151"
            />
            <ScrollView className="h-full w-full  pb-5" showsVerticalScrollIndicator={false}
                        showsHorizontalScrollIndicator={false}>
                <View className="relative h-[90vh] " style={{
                    paddingLeft: scaleFont(20),
                    paddingRight: scaleFont(20),
                }}>

                    {/*/!* 成功提示 *!/*/}
                    {/*{showSuccessMessage && (*/}
                    {/*    <View className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4">*/}
                    {/*        <Text className="text-green-600 text-sm">Settings have been saved.</Text>*/}
                    {/*    </View>*/}
                    {/*)}*/}

                    {/*/!* 错误提示 *!/*/}
                    {/*{error && (*/}
                    {/*    <View className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">*/}
                    {/*        <Text className="text-red-600 text-sm mb-2">{error}</Text>*/}
                    {/*        <TouchableOpacity */}
                    {/*            onPress={loadSettings}*/}
                    {/*            className="bg-red-100 px-3 py-1 rounded"*/}
                    {/*        >*/}
                    {/*            <Text className="text-red-700 text-xs">Retry</Text>*/}
                    {/*        </TouchableOpacity>*/}
                    {/*    </View>*/}
                    {/*)}*/}

                    {/*/!* 加载状态 *!/*/}
                    {/*{isLoading && (*/}
                    {/*    <View className="flex-1 justify-center items-center">*/}
                    {/*        <Text className="text-gray-500 text-sm">loading...</Text>*/}
                    {/*    </View>*/}
                    {/*)}*/}

                    {/* 主要内容 - 只在非加载状态下显示 */}
                    {!isLoading && (
                        <>
                            <View
                        className="  rounded-[20px]   w-full flex-row justify-between items-center "
                        style={{
                            height: scaleFont(74),
                            marginTop: scaleFont(12),
                            paddingRight: scaleFont(16),
                            paddingLeft: scaleFont(16),
                            backgroundColor: "#f9fafb"
                        }}>
                        <View className=" " style={{
                            maxWidth: '60%'
                        }}>
                            <Text
                                className="justify-center text-gray-900 font-medium font-['Roboto']  " style={{
                                fontSize: scaleFont(14)
                            }}>Allow Notification
                            </Text>
                            <Text numberOfLines={2} style={{
                                fontSize: scaleFont(12),
                                color: '#64748B',
                                marginTop: scaleFont(2),
                            }}>
                                Allow display on system lock screen and notification center
                            </Text>

                        </View>

                        <View>
                            <XSwitch value={allowNotification} onChange={throttledSetAllowNotification} />
                        </View>


                    </View>

                    <Text
                        className="justify-center text-slate-500 text-sm font-bold font-['Roboto'] leading-tight tracking-tight"
                        style={{
                            fontSize: scaleFont(14),
                            marginTop: scaleFont(24),
                            marginBottom: scaleFont(12),
                        }}>Receive
                        device notification
                    </Text>



                    <View
                        className="   rounded-[20px]   "
                        style={{
                            marginTop: scaleFont(12),
                            backgroundColor: "#f9fafb"

                        }}>

                        <View className=" w-full flex-row justify-between items-center" style={{
                            height: scaleFont(60),
                            paddingRight: scaleFont(16),
                            paddingLeft: scaleFont(16),
                        }}>
                            <View className=" " style={{
                                maxWidth: '60%'
                            }}>
                                <Text
                                    className="justify-center text-gray-900  font-medium font-['Roboto']  " style={{
                                    fontSize: scaleFont(14)
                                }}>Unread Indicator
                                </Text>
                                <Text numberOfLines={1} style={{
                                    fontSize: scaleFont(12),
                                    color: '#64748B',
                                }}>
                                    Allow Unread Message Markers
                                </Text>

                            </View>

                            <XSwitch value={unreadIndicator} onChange={throttledSetUnreadIndicator} />

                        </View>
                        <View className=" w-full flex-row justify-between items-center" style={{
                            height: scaleFont(60),
                            paddingRight: scaleFont(16),
                            paddingLeft: scaleFont(16),
                        }}>
                            <View className=" " style={{
                                maxWidth: '60%'
                            }}>
                                <Text
                                    className="justify-center text-gray-900  font-medium font-['Roboto']  " style={{
                                    fontSize: scaleFont(14)
                                }}>More Settings
                                </Text>

                            </View>

                            <TouchableOpacity
                                              className="w-5 h-5"
                                              style={{
                                                  width: scaleFont(20),
                                                  height: scaleFont(20)
                                              }}
                                              onPress={() => {
                                                  // 导航到更多设置页面
                                                  router.push('/message/NotificationSettings');
                                              }}
                            >

                                <RightIcon/>
                            </TouchableOpacity>

                        </View>


                    </View>

                        </>
                    )}

                </View>
            </ScrollView>
        </View>
    );
};

export default SelectPlatformView;

const styles = StyleSheet.create({
    headerTitle: {
        fontSize: scaleFont(18),
        color: '#121A26'
    },
});