import React, { useState, useCallback } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    ScrollView,
    StyleSheet,
} from "react-native";
import { Image } from "@/components/ui/image";
import { router } from "expo-router";
import { Input, InputField, InputSlot } from "@/components/ui/input";
import BackIcon from "@/assets/icons/BackIcon";
import SearchIcon from "@/assets/icons/SearchIcon";
import { SvgXml } from "react-native-svg";
import { Box } from "@/components/ui/box";
import { scaleFont } from "@/styles/common";
import {
    Drawer,
    DrawerBackdrop,
    DrawerBody,
    DrawerContent,
    DrawerFooter,
} from "@/components/ui/drawer";
import { back } from "@/utils";
import CheckIcon from "@/assets/images/tab1/CheckIcon";
import TriangleIcon from "@/assets/images/common/TriangleIcon";
import DoorIcon from "@/assets/images/common/DoorIcon";
import RightIcon from "@/assets/images/scene/RightIcon";
import FilterSelectIcon from "@/assets/icons/FilterSelectIcon";
import CameraIcon from "@/assets/icons/CameraIcon";
import CustomNavBar from "@/components/common/NavBar";
import XSwitch from "@/components/common/XSwitch";
import { debounce, throttle } from "@/utils/debounceThrottle";



const SecuritySettings = () => {
    const [searchText, setSearchText] = useState("");
    const [showDrawer, setShowDrawer] = useState(false);
    const [filter, setFilter] = useState("");
    const [currentStep, setCurrentStep] = useState(3);
    const [isEnabled, setIsEnabled] = useState(false);

    const [currentTab, setCurrentTab] = useState(1);
    const [showManage, setShowManage] = useState(false);
    const [manageCount, setManageCount] = useState(-1);
    const [sceneCount, setSceneCount] = useState(-1)
    const [deviceCount, setDeviceCount] = useState(-1)
    const [mangeList, setManageList] = useState([{
        name: "VIZZ10 Group"
    }, {
        name: "Apple Inc"
    }])
    const [sceneList, setSceneList] = useState([{
        name: "Restaurant"
    }, {
        name: "Office"
    }, {
        name: "Living Room"
    }, {
        name: "Studio"
    }])
    const [deviceList, setDeviceList] = useState([{
        name: "RAIDEN"
    }, {
        name: "AKEBONO"
    }, {
        name: "HACHIMAN"
    }])

    // 防抖处理开关状态变化
    const debouncedSwitchToggle = useCallback(
        debounce((value: boolean) => {
            console.log('安全设置开关已更改:', value);
            // 这里可以添加保存到本地存储或发送到服务器的逻辑
        }, 300),
        []
    );

    // 节流处理导航点击
    const throttledNavigation = useCallback(
        throttle((path: any) => {
            router.push(path);
        }, 500),
        []
    );

    // 节流处理筛选器操作
    const throttledFilterToggle = useCallback(
        throttle(() => {
            setShowDrawer(true);
        }, 300),
        []
    );
    const handlerManage = (item: string, index: number) => {
        if (index === manageCount) return
        setManageCount(index)
    }
    const handlerScene = (item: string, index: number) => {
        if (index === sceneCount) return
        setSceneCount(index)
    }
    const handlerDevice = (item: string, index: number) => {
        if (index === deviceCount) return
        setDeviceCount(index)
    }

    const handleSwitchToggle = (value: boolean) => {
        setIsEnabled(value);
        debouncedSwitchToggle(value);
    };

    const handleConfirm = () => {
        setFilter("111");
        setShowDrawer(false);
    };
    const handleReset = () => {
        setFilter("");
        // setShowDrawer(false);
        setManageCount(-1)
        setSceneCount(-1)
        setDeviceCount(-1)
    };
    const handleNext = () => {
        router.push("/room/setRoom4");
    };

    return (
        <View className="h-full bg-white">
            <CustomNavBar
                centerConfig={{
                    type: 'title',
                    title: 'Security Settings',
                }}
                backgroundColor="#fff"
                titleStyle={{ color: '#000' }}

                leftConfig={ {
                    show: true
                }}
                showBorder={false}
                borderColor="#374151"
            />
            <View className="pt-4 px-[1.25rem]">
                <View className="bg-slate-50 rounded-[20px] " >
                    <TouchableOpacity
                        onPress={() => throttledNavigation("/sys/EnablePasswordProtection")}
                        className=" w-full flex-row justify-between items-center"
                        style={[styles.box]}
                    >
                        <View
                            className=" "
                            style={{
                                maxWidth: "80%",
                            }}
                        >
                            <Text
                                className="justify-center text-gray-900  font-bold font-['Roboto']  text-nowrap"
                                style={[styles.boxLeftTxt]}
                            >
                                Security settings
                            </Text>
                        </View>
                        <View
                            className="w-5 h-5"
                            style={{
                                width: scaleFont(20),
                                height: scaleFont(20),
                            }}
                        >
                            <RightIcon />
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => throttledNavigation("/sys/ChangePassword")}
                        className=" w-full flex-row justify-between items-center"
                        style={[styles.box]}
                    >
                        <View
                            className=" "
                            style={{
                                maxWidth: "80%",
                            }}
                        >
                            <Text
                                className="justify-center text-gray-900  font-bold font-['Roboto']  text-nowrap"
                                style={[styles.boxLeftTxt]}
                            >
                                Change The Password
                            </Text>
                        </View>
                        <View
                            className="w-5 h-5"
                            style={{
                                width: scaleFont(20),
                                height: scaleFont(20),
                            }}
                        >
                            <RightIcon />
                        </View>
                    </TouchableOpacity>
                </View>
            </View>
            {/* <View className="pt-2 pl-6 pr-6">
                <Text className="justify-center text-slate-500 text-xs font-normal font-['Roboto'] leading-[150%] tracking-tight">
                    After enabling this function, you will not be able to operate
                    the device directly on the homepage or room interface. You
                    need to verify the password before accessing the device
                    plugin to perform more operations.
                </Text>
            </View> */}
            <View className="mx-5 ">

                <View className=" mt-6 mb-3 flex-row items-center justify-between">
                    <Text className="justify-center text-slate-500 text-sm font-bold font-['Roboto'] leading-tight tracking-tight" style={{
                        fontSize: scaleFont(14)
                    }}>Apply The Password To...</Text>
                    <TouchableOpacity onPress={throttledFilterToggle}>
                        <View className="bg-slate-50 rounded-2xl flex-row items-center justify-center" style={{
                            width: scaleFont(74),
                            height: scaleFont(28),
                        }}>
                            <Text className=" text-slate-500  font-bold font-['Roboto'] items-center justify-center" style={{fontSize:scaleFont(12)}}>Filter</Text>
                            <View className="w-3.5 h-3.5" style={{
                                width: scaleFont(14),
                                height: scaleFont(14),
                                marginLeft: scaleFont(4)
                            }}>
                                <FilterSelectIcon />
                            </View>
                        </View>
                    </TouchableOpacity>
                </View>
                <View className="w-full flex-row justify-between items-center bg-slate-50 rounded-[20px]" style={{
                    height: scaleFont(60),
                    paddingRight: scaleFont(16),
                    paddingLeft: scaleFont(16),
                }}>
                    <View className="flex-row items-center ">
                        <View style={{
                            width: scaleFont(38),
                            height: scaleFont(33),
                            marginRight: scaleFont(4),
                            marginTop: scaleFont(8),
                        }}>
                            <CameraIcon />
                        </View>
                        <View className="flex-col gap-1">
                            <Text className="w-34  justify-center text-gray-900 text-base font-bold font-['Roboto'] leading-snug tracking-tight">POLYTRON RAIDEN</Text>
                            <View className="flex-row items-center">
                                <Text className="justify-center text-slate-500 text-xs font-normal font-['Roboto'] leading-none tracking-tight">hid92356590</Text>
                                <View  style={{width:scaleFont(1),height:scaleFont(10), backgroundColor:"#64748b",marginTop:scaleFont(2), marginLeft: scaleFont(6), marginRight: scaleFont(6) }}></View>
                                <Text className="justify-center text-slate-500 text-xs font-normal font-['Roboto'] leading-none tracking-tight">Office Area</Text>
                            </View>
                        </View>
                        {/* <Text
                            className="justify-center text-gray-900  font-bold font-['Roboto']  " style={{
                                fontSize: scaleFont(16)
                            }}>Leave home
                        </Text> */}

                    </View>

                    <View>
                        <XSwitch value={isEnabled} onChange={handleSwitchToggle} />
                    </View>


                </View>
            </View>
            <Drawer
                isOpen={showDrawer}
                size="none"
                anchor="bottom"
                isKeyboardDismissable={true}

            >
                <DrawerBackdrop className="" />
                <DrawerContent className="rounded-t-lg pt-0 " style={{
                    borderTopLeftRadius: 24,
                    borderTopRightRadius: 24,
                }}>
                    <DrawerBody className="bg-white pt-0 pb-0 ">
                        <View className="items-center justify-center">
                            <Box data-layer="Divider" className="Divider w-10 h-1.5 bg-gray-200 rounded-full"></Box>
                            <Text className="text-center justify-start text-gray-900 text-base font-bold font-['Roboto'] mt-5 leading-7" style={{
                                fontSize: scaleFont(16)
                            }}>Filter</Text>

                            <View className="w-full gap-2 " style={{
                                marginTop: scaleFont(30)
                            }}>
                                {/* Mange */}
                                <View className="mb-6">
                                    <Text className="mb-3 justify-center text-slate-500 text-sm font-bold font-['Roboto'] leading-tight "  style={{
                                        fontSize: scaleFont(14)
                                    }}>Manage</Text>
                                    <View className="flex-row gap-3">
                                        {mangeList.map((item, index) => {
                                            return <TouchableOpacity key={index} className="min-w-32 h-10 px-2 relative rounded-[48px]  flex items-center justify-center" onPress={() => handlerManage(item.name, index)} style={{
                                                backgroundColor: manageCount === index ? '#EBF3FF' : '#f9fafb',
                                            }}>
                                                <Text className="justify-center text-sm font-normal font-['Roboto'] leading-tight" style={{
                                                    color: manageCount === index ? '#0065FD' : '#111827',
                                                    fontSize: scaleFont(14)
                                                }}>{item.name}</Text>
                                            </TouchableOpacity>
                                        })}
                                    </View>
                                </View>
                                {/* Scene */}
                                <View className="mb-6">
                                    <Text className="mb-3 justify-center text-slate-500 text-sm font-bold font-['Roboto'] leading-tight "  style={{
                                        fontSize: scaleFont(14)
                                    }}>Scene</Text>
                                    <View className="flex-row flex-wrap" style={{
                                        gap: scaleFont(12)
                                    }}>
                                        {sceneList.map((item, index) => {
                                            return <TouchableOpacity key={index} className=" relative rounded-[48px]  flex items-center justify-center" onPress={() => handlerScene(item.name, index)} style={{
                                                backgroundColor: sceneCount === index ? '#EBF3FF' : '#f9fafb',
                                                paddingLeft: scaleFont(20),
                                                paddingRight: scaleFont(20),
                                                height: scaleFont(42),
                                            }}>
                                                <Text className="justify-center text-sm font-normal font-['Roboto'] leading-tight" style={{
                                                    color: sceneCount === index ? '#0065FD' : '#111827',
                                                    fontSize: scaleFont(14)
                                                }}>{item.name}</Text>
                                            </TouchableOpacity>
                                        })}
                                    </View>
                                </View>
                                {/* Device */}
                                <View className="mb-7.5">
                                    <Text className="mb-3 justify-center text-slate-500 text-sm font-bold font-['Roboto'] leading-tight " style={{
                                        fontSize: scaleFont(14)
                                    }}>Device</Text>
                                    <View className="flex-row gap-3 flex-wrap">
                                        {deviceList.map((item, index) => {
                                            return <TouchableOpacity key={index} className="min-w-32 relative rounded-[48px]  flex items-center justify-center" onPress={() => handlerDevice(item.name, index)} style={{
                                                backgroundColor: deviceCount === index ? '#EBF3FF' : '#f9fafb',
                                                paddingLeft: scaleFont(20),
                                                paddingRight: scaleFont(20),
                                                height: scaleFont(42),
                                            }}>
                                                <Text className="justify-center text-sm font-normal font-['Roboto'] leading-tight" style={{
                                                    color: deviceCount === index ? '#0065FD' : '#111827',
                                                    fontSize: scaleFont(14)
                                                }}>{item.name}</Text>
                                            </TouchableOpacity>
                                        })}
                                    </View>
                                </View>
                            </View>
                            <View className="flex w-full flex-row items-center justify-between gap-2 mt-8 ">
                                <TouchableOpacity onPress={handleReset}
                                    className="w-36 h-11 relative bg-slate-100 rounded-[48px]  items-center justify-center"
                                    style={{
                                        width: scaleFont(36, 4),
                                        height: scaleFont(11, 4)
                                    }}>
                                    <Text
                                        className="justify-center text-gray-900 font-bold font-['Roboto'] leading-tight" style={{fontSize:scaleFont(16)}}>
                                        Reset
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
                                        className="text-center justify-center text-base-primary-foreground text-white font-bold font-['Roboto']" style={{fontSize:scaleFont(16)}}>
                                        Confirm
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                    </DrawerBody>
                </DrawerContent>
            </Drawer>
        </View>
    );
};

export default SecuritySettings;

const styles = StyleSheet.create({
    headerTitle: {
        fontSize: scaleFont(18),
        color: '#121A26'
    },
    box: {
        height: scaleFont(60),
        paddingRight: scaleFont(16),
        paddingLeft: scaleFont(16),
    },
    boxLeftTxt: {
        fontSize: scaleFont(14),
        color: '#121A26'
    },
});
