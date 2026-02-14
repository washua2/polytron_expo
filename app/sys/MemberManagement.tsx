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
import AddIcon from "@/assets/icons/AddIcon";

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
import CustomNavBar from "@/components/common/NavBar";
import XSwitch from "@/components/common/XSwitch";
import { debounce, throttle } from "@/utils/debounceThrottle";


const MemberManagement = () => {
    const [isEnabled, setIsEnabled] = useState(false);

    // 防抖处理开关状态变化
    const debouncedSwitchToggle = useCallback(
        debounce((value: boolean) => {
            console.log('成员管理开关已更改:', value);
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

    const handleSwitchToggle = (value: boolean) => {
        setIsEnabled(value);
        debouncedSwitchToggle(value);
    };

    return (
        <View className="min-h-[100vh] bg-white h-full">
            <CustomNavBar
                centerConfig={{
                    type: 'title',
                    title: 'Member Management',
                }}
                backgroundColor="#fff"
                titleStyle={{ color: '#000' }}

                leftConfig={ {
                    show: true
                }}
                rightConfig={{
                    show: true,
                    icon:  <TouchableOpacity className="w-6">
                        <AddIcon/>
                    </TouchableOpacity>
                }}
                showBorder={false}
                borderColor="#374151"
            />

            <View className="pt-4 px-[1.25rem]">
                <View className="bg-slate-50 rounded-[20px] " >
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
                            <View className="flex-col gap-1">
                                <Text className="w-34  justify-center text-gray-900 text-base font-bold font-['Roboto'] leading-snug tracking-tight" style={{
                                    fontSize: scaleFont(16),
                                }}>VIZZl0 Group</Text>
                                <View className="flex-row items-center">
                                    <Text className="justify-center text-slate-500 text-xs font-normal font-['Roboto'] tracking-tight" style={{
                                        fontSize: scaleFont(12),
                                    }}>6 rooms</Text>
                                    <View style={{ width: scaleFont(1), height: scaleFont(10), backgroundColor: "#64748b", marginTop: scaleFont(2), marginLeft: scaleFont(6), marginRight: scaleFont(6) }}></View>
                                    <Text className="justify-center text-slate-500 text-xs font-normal font-['Roboto']  tracking-tight" style={{
                                        fontSize: scaleFont(12),
                                    }}>0 devices</Text>
                                </View>
                            </View>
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
                            <View className="flex-col gap-1">
                                <Text className="w-34  justify-center text-gray-900 text-base font-bold font-['Roboto'] leading-snug tracking-tight" style={{
                                    fontSize: scaleFont(16),
                                }}>Apple Inc</Text>
                                <View className="flex-row items-center">
                                    <Text className="justify-center text-slate-500 text-xs font-normal font-['Roboto'] leading-none tracking-tight" style={{
                                        fontSize: scaleFont(12),
                                    }}>6 rooms</Text>
                                    <View style={{ width: scaleFont(1), height: scaleFont(10), backgroundColor: "#64748b", marginTop: scaleFont(2), marginLeft: scaleFont(6), marginRight: scaleFont(6) }}></View>
                                    <Text className="justify-center text-slate-500 text-xs font-normal font-['Roboto'] leading-none tracking-tight" style={{
                                        fontSize: scaleFont(12),
                                    }}>0 devices</Text>
                                </View>
                            </View>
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
            <View className="mx-5 mt-8">

                <View className="w-full flex-row justify-between items-center bg-slate-50 rounded-[20px]" style={{
                    height: scaleFont(96),
                    paddingRight: scaleFont(16),
                    paddingLeft: scaleFont(16),
                }}>
                    <View className="flex-row items-center ">
                        <View className="flex-col gap-1">
                            <Text className="w-34  justify-center text-gray-900  font-bold font-['Roboto'] leading-snug " style={{
                                fontSize: scaleFont(16),
                            }}>Automatic member switching</Text>
                            <Text className="justify-center text-slate-500 text-xs font-normal font-['Roboto']  tracking-tight" style={{
                                width: scaleFont(219),
                                fontSize: scaleFont(12),
                            }}>Automatically switch linked households based on location and usage habits</Text>
                        </View>

                    </View>

                    <View>
                        <XSwitch value={isEnabled} onChange={handleSwitchToggle} />
                    </View>


                </View>
            </View>

        </View>
    );
};

export default MemberManagement;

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
