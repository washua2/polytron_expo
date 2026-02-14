import React, {useState, useCallback} from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    ScrollView, StyleSheet, Alert
} from 'react-native';
import {router} from "expo-router";
import BackIcon from "@/assets/icons/BackIcon";
import {scaleFont} from "@/styles/common";
import {back} from "@/utils";
import RightIcon from "@/assets/images/scene/RightIcon";
import CustomNavBar from "@/components/common/NavBar";
import {Bell} from "lucide-react-native";
import XSwitch from "@/components/common/XSwitch";
import {debounce, throttle} from "@/utils/debounceThrottle";

const SelectPlatformView = () => {
    const [searchText, setSearchText] = useState('');
    const [showDrawer, setShowDrawer] = useState(false);
    const [filter, setFilter] = useState('');
    const [currentStep, setCurrentStep] = useState(3)
    // 通知总开关、设备通知、场景通知 独立本地状态
    const [allowAll, setAllowAll] = useState(true);
    const [deviceEnabled, setDeviceEnabled] = useState(true);
    const [sceneEnabled, setSceneEnabled] = useState(true);

    const [currentTab, setCurrentTab] = useState(1);
    const [showManage, setShowManage] = useState(false)

    const ReceivedList = [
        {
            name: "Home sharing",
            desc: "Receive home sharing message",
            selected: true,
        },
        {
            name: "Share device",
            desc: 'Receive device sharing message',
            selected: true,
        },
        {
            name: 'Official messages',
            desc: "Receive Xiaomi Home official messages",
            selected: true,
        }
    ]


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
    const throttledSetAllowAll = useCallback(
        throttle((value: boolean) => {
            setAllowAll(value);
            if (!value) {
                setDeviceEnabled(false);
                setSceneEnabled(false);
            }
        }, 200),
        []
    );

    const throttledSetDeviceEnabled = useCallback(
        throttle((value: boolean) => {
            if (!allowAll) return;
            setDeviceEnabled(value);
        }, 200),
        [allowAll]
    );

    const throttledSetSceneEnabled = useCallback(
        throttle((value: boolean) => {
            if (!allowAll) return;
            setSceneEnabled(value);
        }, 200),
        [allowAll]
    );

    const handleConfirm = debouncedHandleConfirm;
    const handleReset = debouncedHandleReset;
    const handleNext = debouncedHandleNext;

    return (
        <View style={{
            backgroundColor: '#fff'
        }}>
            <CustomNavBar
                centerConfig={{
                    type: 'title',
                    title: 'Notification Setting',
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


                    <View
                        className=" rounded-[20px]   "
                        style={{
                            marginTop: scaleFont(12),
                            paddingRight: scaleFont(20),
                            paddingLeft: scaleFont(20),
                            paddingTop: scaleFont(16),
                            paddingBottom: scaleFont(16),
                            backgroundColor: '#f9fafb'
                        }}>
                        <View className="w-full flex-row justify-between items-center ">
                            <View className=" " style={{
                                maxWidth: '80%'
                            }}>
                                <Text
                                    className=" justify-center text-gray-900 font-medium font-['Roboto'] leading-tight tracking-tight text-nowrap"
                                    style={{
                                        color:'#121A26',
                                        fontSize: scaleFont(14)
                                    }}>Allow Notification
                                </Text>
                                <Text className="text-nowrap" style={{
                                    fontSize: scaleFont(12),
                                    color: '#64748B',
                                }}>
                                    After turning this off, there will be no...
                                </Text>
                            </View>

                            <XSwitch value={allowAll} onChange={throttledSetAllowAll}/>
                        </View>

                    </View>

                    <Text
                        className="justify-center text-slate-500 text-sm font-medium font-['Roboto'] leading-tight tracking-tight"
                        style={{
                            fontSize: scaleFont(14),
                            marginTop: scaleFont(24),
                            marginBottom: scaleFont(12),
                        }}>Receive system notification
                    </Text>


                    <View
                        className="   rounded-[20px] "
                        style={{
                            backgroundColor: '#f9fafb'

                        }}>

                        <TouchableOpacity onPress={()=> router.push('/message/SystemNotification')} className=" w-full flex-row justify-between items-center" style={{
                            height: scaleFont(60),
                            paddingRight: scaleFont(16),
                            paddingLeft: scaleFont(16),
                        }}>
                            <View className=" " style={{
                                maxWidth: '80%'
                            }}>
                                <Text
                                    className="justify-center text-gray-900  font-medium font-['Roboto']  "
                                    style={{
                                        fontSize: scaleFont(14)
                                    }}>System notification
                                </Text>
                                <Text numberOfLines={1} style={{
                                    fontSize: scaleFont(12),
                                    color: '#64748B',
                                    marginTop: scaleFont(4)
                                }}>
                                    Official News
                                </Text>
                            </View>
                            <TouchableOpacity
                                className="w-5 h-5"
                                style={{
                                    width: scaleFont(20),
                                    height: scaleFont(20)
                                }}
                            >
                                <RightIcon/>
                            </TouchableOpacity>

                        </TouchableOpacity>

                    </View>

                    <Text
                        className="justify-center text-slate-500 text-sm font-medium font-['Roboto'] leading-tight tracking-tight"
                        style={{
                            fontSize: scaleFont(14),
                            marginTop: scaleFont(24),
                            marginBottom: scaleFont(12),
                        }}>Receive device notification
                    </Text>


                    <View
                        className="   rounded-[20px]   "
                        style={{
                            backgroundColor: '#f9fafb'

                        }}>

                        <View className=" w-full flex-row justify-between items-center" style={{
                            height: scaleFont(60),
                            paddingRight: scaleFont(16),
                            paddingLeft: scaleFont(16),
                        }}>
                            <View className=" " style={{
                                maxWidth: '80%'
                            }}>
                                <Text
                                    className="justify-center text-gray-900  font-medium font-['Roboto']  "
                                    style={{
                                        fontSize: scaleFont(14)
                                    }}>Device notification
                                </Text>
                            </View>
                            <XSwitch value={deviceEnabled} onChange={throttledSetDeviceEnabled}/>

                        </View>
                        <TouchableOpacity onPress={() => router.push('/message/DeviceNotification')} className=" w-full flex-row justify-between items-center" style={{
                            height: scaleFont(60),
                            paddingRight: scaleFont(16),
                            paddingLeft: scaleFont(16),
                        }}>
                            <View className=" " style={{
                                maxWidth: '80%'
                            }}>
                                <Text
                                    className="justify-center text-gray-900  font-medium font-['Roboto'] text-nowrap "
                                    style={{
                                        fontSize: scaleFont(14)
                                    }}>Device notification management
                                </Text>
                            </View>
                            <TouchableOpacity
                                className="w-5 h-5"
                                style={{
                                    width: scaleFont(20),
                                    height: scaleFont(20)
                                }}
                            >
                                <RightIcon/>
                            </TouchableOpacity>

                        </TouchableOpacity>
                    </View>
                    <Text
                        className="justify-center text-slate-500 text-sm font-medium font-['Roboto'] leading-tight tracking-tight"
                        style={{
                            fontSize: scaleFont(14),
                            marginTop: scaleFont(24),
                            marginBottom: scaleFont(12),
                        }}>Received scene messages
                    </Text>

                    <View
                        className=" rounded-[20px]   "
                        style={{
                            backgroundColor: '#f9fafb'

                        }}>

                        <View className=" w-full flex-row justify-between items-center" style={{
                            height: scaleFont(60),
                            paddingRight: scaleFont(16),
                            paddingLeft: scaleFont(16),
                        }}>
                            <View className=" " style={{
                                maxWidth: '80%'
                            }}>
                                <Text
                                    className="justify-center text-gray-900  font-medium font-['Roboto']  text-nowrap"
                                    style={{
                                        fontSize: scaleFont(14)
                                    }}>Scene implementation result
                                </Text>
                                <Text
                                    className="justify-center text-gray-900  font-medium font-['Roboto']  text-nowrap"
                                    style={{
                                        fontSize: scaleFont(14)
                                    }}>
                                    notification
                                </Text>
                            </View>
                            <XSwitch value={sceneEnabled} onChange={throttledSetSceneEnabled}/>

                        </View>
                        <TouchableOpacity onPress={() => router.push('/message/SceneNotification')} className=" w-full flex-row justify-between items-center" style={{
                            height: scaleFont(60),
                            paddingRight: scaleFont(16),
                            paddingLeft: scaleFont(16),
                        }}>
                            <View className=" " style={{
                                maxWidth: '80%'
                            }}>
                                <Text
                                    className="justify-center text-gray-900  font-medium font-['Roboto']  text-nowrap"
                                    style={{
                                        fontSize: scaleFont(14)
                                    }}>Scene notification management
                                </Text>
                            </View>
                            <TouchableOpacity
                                className="w-5 h-5"
                                style={{
                                    width: scaleFont(20),
                                    height: scaleFont(20)
                                }}
                            >
                                <RightIcon/>
                            </TouchableOpacity>

                        </TouchableOpacity>
                    </View>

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
