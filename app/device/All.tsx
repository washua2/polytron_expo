import React, {useState, useCallback} from 'react';
import {Box} from "@/components/ui/box";
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    Platform,
} from 'react-native';
import {Image} from "@/components/ui/image";
import {router} from "expo-router";
import BackIcon from "@/assets/icons/BackIcon";
import {scaleFont} from "@/styles/common";
import {back} from "@/utils";
import SelectIcon from "@/assets/images/common/SelectIcon";
import NoSelectIcon from "@/assets/images/common/NoSelectIcon";
import SelectMenuIcon from "@/assets/images/device/SelectMenuIcon";
import AllSelectMenuIcon from "@/assets/images/device/AllSelectMenuIcon";
import CustomNavBar from "@/components/common/NavBar";
import { debounce, throttle } from '@/utils/debounceThrottle';
import Img1 from "@/assets/CameraImgs/Img1.svg";
import Img2 from "@/assets/CameraImgs/Img2.svg";
import Img3 from "@/assets/CameraImgs/Img3.svg";

export default function PageView() {


    const [selectDeal, setSelectDeal] = useState(false); //
    const [isAllSelect, setIsAllSelect] = useState(false); //
    const [list, setList] = useState([
        {
            id: 1, name: 'POLYTRON RAIDEN', model: 'PR-1000', status: 'Online',
            desc: 'Meeting Room',
            select: false,
            img: <Img1/>
        },
        {
            id: 2, name: 'POLYTRON RAIDEN', model: 'PR-2000', status: 'Offline',
            desc: 'Restaurant',
            select: false,
            img: <Img2/>
        },
        {
            id: 3, name: 'POLYTRON RAIDEN', model: 'PR-3000', status: 'Online',
            desc: 'Workshop',
            select: false,
            img: <Img3/>
        }
    ])

    // 节流的设备选择处理函数
    const throttledHandleSelectDeal = useCallback(
        throttle((i: number) => {
            setList(list.map((item, index) => {
                if (index === i) {
                    return {
                        ...item,
                        select: !item.select
                    }
                }
                return item
            }))
        }, 200),
        [list]
    );

    const handleSelectDeal = (i: number) => {
        throttledHandleSelectDeal(i);
    }

    // 节流的全选处理函数
    const throttledHandleSelectAll = useCallback(
        throttle((isAllSelect: boolean) => {
            setIsAllSelect(isAllSelect)
            setList(list.map((item, index) => {
                return {
                    ...item,
                    select: isAllSelect
                }
                return item
            }))
        }, 300),
        [list]
    );

    const handleSelectAll = (isAllSelect: boolean) => {
        throttledHandleSelectAll(isAllSelect);
    }

    return (
        <View className="relative h-full">
            <CustomNavBar
                centerConfig={{
                    type: 'title',
                    title: 'All devices',
                }}
                backgroundColor="#fff"
                titleStyle={{ color: '#0A0A14',fontSize:scaleFont(18),fontWeight:'700' }}
                leftConfig={ {
                    show: true
                }}
                rightConfig={{
                    show: true,
                    icon:  <TouchableOpacity onPress={() => handleSelectAll(!isAllSelect)} className="w-6" style={{
                        width: scaleFont(24),
                        height: scaleFont(24)
                    }}>
                        {
                            isAllSelect ? <AllSelectMenuIcon/> : <SelectMenuIcon/>
                        }

                    </TouchableOpacity>,
                    onPress: () => handleSelectAll(!isAllSelect)
                }}
                showBorder={false}
                borderColor="#374151"
            />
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
                                <View className="flex flex-row items-center justify-between" key={index} style={{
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


                                        <View className='items-center justify-center' style={{
                                            width: scaleFont(26),
                                            height: scaleFont(32),
                                        }}>
                                            {
                                                item.img
                                            }
                                        </View>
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
                                                }}>{item.desc}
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
                                            {item.select ? <SelectIcon/> : <NoSelectIcon/>}
                                        </TouchableOpacity>
                                    }
                                </View>
                            ))
                        }

                    </View>
                </View>
            </ScrollView>
            <View className="absolute bottom-6 left-0 w-full items-center justify-center ">
                <View
                    className="w-[90%] h-14 p-2  rounded-[32px] inline-flex justify-center items-center gap-2.5 "
                    style={{
                        marginTop: scaleFont(50),
                        backgroundColor: "#121a26"
                    }}>
                    <Text
                        className="text-center justify-start text-white text-base font-bold font-['Roboto'] leading-snug">
                        Confirm
                    </Text>
                </View>
            </View>
        </View>

    );
};


const styles = StyleSheet.create({
    headerTitle: {
        fontSize: scaleFont(18),
        color: '#121A26'
    },
});