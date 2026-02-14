import React, {useState, useCallback, useMemo} from 'react';
import {Box} from "@/components/ui/box";
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    Platform, SafeAreaView,
} from 'react-native';
import {router} from "expo-router";
import BackIcon from "@/assets/icons/BackIcon";
import {scaleFont} from "@/styles/common";
import {back} from "@/utils";
import {debounce, throttle} from "@/utils/debounceThrottle";

import RightIcon from "@/assets/images/scene/RightIcon";
import DelIcon from "@/assets/images/scene/DelIcon";
import MenuIcon from "@/assets/images/scene/MenuIcon";
import AddIcon2 from "@/assets/images/scene/AddIcon2";
import CustomNavBar from "@/components/common/NavBar";
import Constants from "expo-constants";

export default function PageView() {


    const [selectDeal, setSelectDeal] = useState(false); //
    const [isAllSelect, setIsAllSelect] = useState(true); //
    const [list, setList] = useState([
        {
            name: 'Backyard',
            num: '2',
            icon: require('@/assets/images/device/raiden.png'),
            select: false
        },
        {
            name: 'Restaurant',
            num: '1',
            icon: require('@/assets/images/device/raiden.png'),
            select: false
        },
        {
            name: 'Office',
            num: '1',
            icon: require('@/assets/images/device/raiden.png'),
            select: false
        },
        {
            name: 'Workshop',
            num: '2',
            icon: require('@/assets/images/device/raiden.png'),
            select: false
        }
    ])

    // 使用节流优化选择操作，避免快速点击导致的状态混乱
    const handleSelectDeal = useCallback(throttle((i: number) => {
        setList(prevList => prevList.map((item, index) => {
            if (index === i) {
                return {
                    ...item,
                    select: !item.select
                }
            }
            return item
        }))
    }, 300), []);

    // 使用节流优化全选操作
    const handleSelectAll = useCallback(throttle((isAllSelect: boolean) => {
        setIsAllSelect(isAllSelect)
        setList(prevList => prevList.map((item, index) => {
            return {
                ...item,
                select: isAllSelect
            }
        }))
    }, 300), []);

    // 使用防抖优化导航操作
    const handleNavigateToSceneEditing = useCallback(debounce(() => {
        router.push('/scene/SceneEditing');
    }, 200), []);

    // 使用防抖优化添加场景操作
    const handleNavigateToAddScene = useCallback(debounce(() => {
        router.push('/scene/AddScene');
    }, 200), []);

    return (
        <View className="relative h-full">
            <SafeAreaView style={{
                paddingTop: Platform.OS === 'android' ? Constants.statusBarHeight : 0,
                backgroundColor: '#fff'
                // backgroundColor: '#f7f9fb'
            }}>
            </SafeAreaView>
            <View className="bg-white flex-row items-center justify-between w-100vw h-14 pl-6 pr-6">
                <View style={{
                    width: scaleFont(62),
                }}>
                    <TouchableOpacity onPress={() => back()}>
                        <BackIcon></BackIcon>
                    </TouchableOpacity>
                </View>
                <Text className=" text-center justify-center font-bold font-['Roboto']" style={styles.headerTitle}>
                    Scene Management
                </Text>
                <TouchableOpacity onPress={() => handleSelectAll(!isAllSelect)} className="w-6 flex-row items-center" style={{
                    width: scaleFont(62),
                    height: scaleFont(24),
                    justifyContent: 'flex-end'
                }}>
                    <Text style={{
                        color: "#0065FD",
                        fontSize: scaleFont(14)
                    }}>
                        {
                            isAllSelect?'Edit':'Complete'
                        }
                    </Text>

                </TouchableOpacity>
            </View>
            <ScrollView className="h-full w-full bg-white " showsVerticalScrollIndicator={false}
                        showsHorizontalScrollIndicator={false}>
                <View className="relative ">

                    <View className="device-list " style={{
                        paddingTop: scaleFont(16),
                        paddingRight: scaleFont(20),
                        paddingLeft: scaleFont(20),
                        paddingBottom: scaleFont(150)
                    }}>
                        {
                            list.map((item, index) => (
                                <TouchableOpacity onPress={handleNavigateToSceneEditing} className="flex flex-row items-center justify-between" key={index} style={{
                                    backgroundColor: "#f8fafc",
                                    height: scaleFont(74),
                                    paddingRight: scaleFont(16),
                                    paddingLeft: scaleFont(16),
                                    borderRadius: scaleFont(20),
                                    marginBottom: scaleFont(12)
                                }}>
                                    <View className="flex flex-row items-center " style={{
                                        gap: scaleFont(16),
                                    }}>
                                        {
                                            !isAllSelect?<View style={{
                                                width: scaleFont(22),
                                                height: scaleFont(22)
                                            }}>
                                                <DelIcon></DelIcon>
                                            </View>:null
                                        }

                                        <View>
                                            <Text
                                                className="justify-center text-gray-900 text-sm font-bold font-['Roboto'] mt-1 "
                                                style={{
                                                    fontSize: scaleFont(14)
                                                }}>{item.name}
                                            </Text>
                                            <Text
                                                className="justify-center text-slate-500 text-xs font-normal font-['Roboto']  "
                                                style={{
                                                    fontSize: scaleFont(12),
                                                    marginTop: scaleFont(4)
                                                }}>{item.num} devices
                                            </Text>
                                        </View>
                                    </View>
                                    {
                                        <TouchableOpacity onPress={() => handleSelectDeal(index)}
                                                          className="w-5 h-5"
                                                          style={{
                                                              width: scaleFont(20),
                                                              height: scaleFont(20)
                                                          }}
                                        >

                                            {
                                                isAllSelect?<RightIcon/>:<MenuIcon/>

                                            }
                                        </TouchableOpacity>
                                    }
                                </TouchableOpacity>
                            ))
                        }

                    </View>
                </View>
            </ScrollView>
            {/*<View className="absolute bottom-6 left-0 w-full items-center justify-center ">*/}
            {/*    <View*/}
            {/*        className="w-[90%] h-14 p-2  rounded-[32px] inline-flex justify-center items-center gap-2.5 "*/}
            {/*        style={{*/}
            {/*            marginTop: scaleFont(50),*/}
            {/*            backgroundColor: "#121a26"*/}
            {/*        }}>*/}
            {/*        <Text*/}
            {/*            className="text-center justify-start text-white text-base font-bold font-['Roboto'] leading-snug">*/}
            {/*            Confirm*/}
            {/*        </Text>*/}
            {/*    </View>*/}
            {/*</View>*/}

            {
                isAllSelect?<View className="absolute " style={{
                    right: scaleFont(20),
                    bottom: scaleFont(24)
                }}>
                    <TouchableOpacity onPress={handleNavigateToAddScene}
                        style={{
                            width: scaleFont(68),
                            height: scaleFont(68),
                        }}>
                        <AddIcon2/>

                    </TouchableOpacity>
                </View>:null
            }

        </View>

    );
};


const styles = StyleSheet.create({
    headerTitle: {
        fontSize: scaleFont(18),
        color: '#121A26'
    },
});