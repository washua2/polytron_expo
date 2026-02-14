import React, {useState, useCallback} from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    ScrollView, StyleSheet
} from 'react-native';
import {router} from "expo-router";
import {scaleFont} from "@/styles/common";
import {back} from "@/utils";
import CheckIcon from "@/assets/images/tab1/CheckIcon";
import TriangleIcon from "@/assets/images/common/TriangleIcon";
import DoorIcon from "@/assets/images/common/DoorIcon";
import CustomNavBar from "@/components/common/NavBar";
import XSwitch from "@/components/common/XSwitch";
import {debounce, throttle} from "@/utils/debounceThrottle";

const SelectPlatformView = () => {
    const [showDrawer, setShowDrawer] = useState(false);
    const [filter, setFilter] = useState('');
    const [isEnabled, setIsEnabled] = useState(false);
    const [showManage, setShowManage] = useState(false)
    const [selectedGroup, setSelectedGroup] = useState('VIZZl0 Group');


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
    const throttledSetIsEnabled = useCallback(
        throttle((value: boolean) => {
            setIsEnabled(value)
        }, 200),
        []
    );

    const handleConfirm = debouncedHandleConfirm;
    const handleReset = debouncedHandleReset;
    const handleNext = debouncedHandleNext;

    return (
        <>
            <CustomNavBar
                centerConfig={{
                    type: 'title',
                    title: 'Scene Notification',
                }}
                backgroundColor="#fff"
                titleStyle={{ color: '#000' }}

                leftConfig={ {
                    show: true
                }}
                showBorder={false}
                borderColor="#374151"
            />
            <ScrollView className="h-full w-full bg-white pb-5" showsVerticalScrollIndicator={false}
                        showsHorizontalScrollIndicator={false}>
                <View className="relative h-[90vh] " style={{
                    paddingLeft: scaleFont(20),
                    paddingRight: scaleFont(20),
                }}>


                    <View style={{
                        zIndex: 8,
                        marginTop: scaleFont(16)
                    }}>
                        <TouchableOpacity onPress={() => setShowManage(!showManage)}
                                          className="flex-row items-center  relative" style={{
                            height: scaleFont(24),

                        }}>
                            <Text className="font-bold" style={{
                                fontSize: scaleFont(16)
                            }}>{selectedGroup}</Text>
                            <View style={{
                                width: scaleFont(9),
                                height: scaleFont(6),
                                marginTop: scaleFont(4),
                                marginLeft: scaleFont(4)
                            }}>
                                <TriangleIcon/>
                            </View>

                            {
                                !showManage ? null :
                                    <View
                                        className="absolute  w-52 bg-white rounded-2xl  overflow-hidden "
                                        style={{
                                            width: scaleFont(213),
                                            top: scaleFont(30),
                                            left: 0,
                                            backgroundColor: '#fff',
                                            zIndex: 99,
                                            boxShadow: '0 6px 30px 0 rgba(103, 107, 121, 0.25)'

                                        }}>

                                        {
                                            ['All Scenes', 'VIZZl0 Group', 'Apple Inc'].map((item, index) => {
                                                return (
                                                    <TouchableOpacity key={index} onPress={() => { setSelectedGroup(item); setShowManage(false); }} className="flex-row items-center justify-between "
                                                          style={{
                                                              height: scaleFont(54),
                                                              paddingLeft: scaleFont(16),
                                                              paddingRight: scaleFont(16),
                                                              backgroundColor: item === selectedGroup ? "#f9fafb" : "#fff",
                                                          }}>
                                                        <Text
                                                            className="justify-start text-slate-500  font-bold font-['Roboto'] "
                                                            style={{
                                                                color: item === selectedGroup ? "#0066FF" : "#64748B",
                                                                fontWeight: item === selectedGroup ? "bold" : "400",
                                                                fontSize: scaleFont(16),
                                                            }}>
                                                            {item}
                                                        </Text>
                                                        <View style={{
                                                            width: scaleFont(16),
                                                            height: scaleFont(16)
                                                        }}>
                                                            {item === selectedGroup ? <CheckIcon/> : null}
                                                        </View>
                                                    </TouchableOpacity>
                                                )
                                            })
                                        }

                                    </View>
                            }
                        </TouchableOpacity>
                    </View>
                    <Text
                        className="justify-center text-slate-500  font-medium font-['Roboto'] leading-tight tracking-tight"
                        style={{
                            fontSize: scaleFont(14),
                            marginTop: scaleFont(20)
                        }}>Recommended
                        Scene Name
                    </Text>

                    <View
                        className=" bg-white rounded-[20px]   "
                        style={{
                            marginTop: scaleFont(12)
                        }}>

                        <View className=" w-full flex-row justify-between items-center" style={{
                            height: scaleFont(60),
                            paddingRight: scaleFont(16),
                            paddingLeft: scaleFont(16),
                            backgroundColor: '#f9fafb',
                            borderRadius: scaleFont(20)
                        }}>
                            <View className="flex-row items-center ">
                                <View className="flex-row items-center justify-center" style={{
                                    width: scaleFont(38),
                                    height: scaleFont(33),
                                    marginRight: scaleFont(4)
                                }}>
                                    <DoorIcon/>
                                </View>
                                <Text
                                    className="justify-center text-gray-900  font-medium font-['Roboto']  " style={{
                                    fontSize: scaleFont(16)
                                }}>Leave home
                                </Text>

                            </View>

                            <View>
                                <XSwitch value={isEnabled} onChange={throttledSetIsEnabled} />
                            </View>


                        </View>
                    </View>
                </View>
            </ScrollView>
        </>
    );
};

export default SelectPlatformView;

const styles = StyleSheet.create({
    headerTitle: {
        fontSize: scaleFont(18),
        color: '#121A26'
    },
});