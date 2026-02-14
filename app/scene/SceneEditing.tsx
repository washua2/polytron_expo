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
import BackIcon from "@/assets/icons/BackIcon";
import {scaleFont} from "@/styles/common";
import {back} from "@/utils";
import {debounce, throttle} from "@/utils/debounceThrottle";

import RightIcon from "@/assets/images/scene/RightIcon";
import {Drawer, DrawerBackdrop, DrawerBody, DrawerContent} from "@/components/ui/drawer";
import {Input, InputField} from "@/components/ui/input";
import CustomNavBar from "@/components/common/NavBar";
import Img1 from "@/assets/CameraImgs/Img1.svg";
import Img2 from "@/assets/CameraImgs/Img2.svg";
import Img3 from "@/assets/CameraImgs/Img3.svg";

export default function PageView() {

    const [showAddDrawer, setShowAddDrawer] = useState(false);

    const [selectDeal, setSelectDeal] = useState(false); //
    const [isAllSelect, setIsAllSelect] = useState(false); //
    const [list, setList] = useState([
        {
            id: 1, name: 'POLYTRON RAIDEN', model: 'PR-1000', status: 'Online',
            img: <Img1/>,
            select: false

        },
        {
            id: 2, name: 'POLYTRON RAIDEN', model: 'PR-2000', status: 'Offline',
            img: <Img2/>,
            select: false

        },
        {
            id: 3, name: 'POLYTRON RAIDEN', model: 'PR-3000', status: 'Online',
            img: <Img3/>,
            select: false
        },
    ])


    // 使用节流优化选择操作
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

    // 使用防抖优化确认操作
    const handleConfirm = useCallback(debounce(() => {
        setShowAddDrawer(false);
        back()
        // 这里可以添加确认后的API调用
        console.log('确认场景编辑');
    }, 200), []);

    // 使用防抖优化抽屉操作
    const showSetDrawer = useCallback(debounce(() => {
        setShowAddDrawer(true);
    }, 200), []);

    const handleCloseDrawer = useCallback(debounce(() => {
        setShowAddDrawer(false);
    }, 200), []);

    return (
        <View className="relative h-full">
            <CustomNavBar
                centerConfig={{
                    type: 'title',
                    title: 'Scene Editing',
                }}
                backgroundColor="#fff"
                titleStyle={{ color: '#000' }}

                leftConfig={ {
                    show: true
                }}
                showBorder={false}
                borderColor="#374151"
            />
            <ScrollView className="h-full w-full bg-white " showsVerticalScrollIndicator={false}
                        showsHorizontalScrollIndicator={false}>
                <View className="relative " style={{
                    paddingRight: scaleFont(20),
                    paddingLeft: scaleFont(20),
                }}>


                    <TouchableOpacity onPress={()=>showSetDrawer()} className="flex-row items-center justify-between" style={{
                        backgroundColor: '#f9fafb',
                        height: scaleFont(60),
                        marginTop: scaleFont(16),
                        paddingRight: scaleFont(20),
                        paddingLeft: scaleFont(16),
                        borderRadius: scaleFont(16)

                    }}>
                        <Text className="font-['Roboto']" style={{
                            color: "#121A26",
                            fontSize: scaleFont(16),
                            fontWeight: 'bold'
                        }}>
                            Scene Devices
                        </Text>

                        <View className="flex-row items-center font-['Roboto']">
                            <Text style={{
                                color: "#64748B",
                                fontSize: scaleFont(12),
                                fontWeight: '400'
                            }}>
                                Backyard
                            </Text>
                            <View style={{
                                width: scaleFont(16),
                                height: scaleFont(16),
                                marginLeft: scaleFont(6)
                            }}>
                                <RightIcon/>
                            </View>
                        </View>

                    </TouchableOpacity>

                    <View className="flex-row items-center justify-between" style={{
                        marginTop: scaleFont(30),
                        marginBottom: scaleFont(16),

                    }}>
                        <Text className="font-['Roboto']" style={{
                            color: "#121A26",
                            fontSize: scaleFont(18),
                            fontWeight: 'bold',
                        }}>
                            Scene Devices
                        </Text>
                        <Text className="font-['Roboto']" style={{
                            fontSize: scaleFont(14),
                            fontWeight: 'bold',
                            color: '#0065FD'
                        }}>
                            +Add
                        </Text>
                    </View>

                    <View className="device-list " style={{
                        paddingTop: scaleFont(16),
                        paddingBottom: scaleFont(150)
                    }}>
                        {
                            list.map((item, index) => (
                                <View className="flex flex-row items-center justify-between" key={index} style={{
                                    backgroundColor: index==0?"#f9fafb":'#fff',
                                    height: scaleFont(74),
                                    paddingRight: scaleFont(16),
                                    paddingLeft: scaleFont(16),
                                    borderRadius: scaleFont(20),
                                    marginBottom: scaleFont(12)
                                }}>
                                    <View className="flex flex-row items-center " style={{
                                        gap: scaleFont(15),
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
                                                }}>RAIDEN{index}
                                            </Text>
                                        </View>
                                    </View>
                                </View>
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


            <Drawer
                isOpen={showAddDrawer}
                size="none"
                anchor="bottom"
                isKeyboardDismissable={true}
                onClose={handleCloseDrawer}
            >
                <DrawerBackdrop className=""/>
                <DrawerContent className="rounded-t-lg pt-0 " style={{
                    borderTopLeftRadius: 24,
                    borderTopRightRadius: 24,
                }}>
                    <DrawerBody className="px-3  bg-white pt-0 pb-0">
                        <View className="items-center justify-center">
                            <Box data-layer="Divider" className="Divider w-10 h-1.5 bg-gray-200 rounded-full "></Box>

                            <Text
                                className="text-center justify-center text-gray-900 text-base  font-['Roboto'] font-bold mt-5"
                                style={{
                                    fontSize: scaleFont(16)
                                }}>
                                Modify Scene Name
                            </Text>

                            <View className=" w-full" style={{
                                marginTop: scaleFont(18)
                            }}>
                                <Input
                                    className="w-full relative bg-gray-50 rounded-[73px] border-0 overflow-hidden"
                                    variant="outline"
                                    size="md"
                                    isDisabled={false}
                                    isReadOnly={false}
                                    style={{
                                        height: scaleFont(48),
                                        paddingLeft: scaleFont(20)
                                    }}
                                >
                                    <InputField
                                        className=" justify-start text-gray-900 text-sm font-normal font-['Roboto'] rounded-[73px]"
                                        placeholderClassName="justify-start text-slate-400 text-sm font-normal font-['Roboto']"
                                        placeholder="Please enter "
                                        style={{
                                            fontSize: scaleFont(14),
                                        }}
                                    />
                                </Input>
                            </View>

                            <View className="flex w-full flex-row items-center justify-between gap-2 mt-8 " style={{
                                marginTop: scaleFont(55)
                            }}>
                                <TouchableOpacity onPress={handleCloseDrawer}
                                                  className="w-36 h-11 relative bg-slate-100 rounded-[48px]  items-center justify-center"
                                                  style={{
                                                      width: scaleFont(36, 4),
                                                      height: scaleFont(11, 4)
                                                  }}>
                                    <Text
                                        className="justify-center text-gray-900  font-bold font-['Roboto'] " style={{
                                        fontSize: scaleFont(16)
                                    }}>
                                        Cancel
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
                                        className="text-center justify-center text-white font-bold font-['Roboto']"
                                        style={{
                                            fontSize: scaleFont(16)
                                        }}>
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


const styles = StyleSheet.create({
    headerTitle: {
        fontSize: scaleFont(18),
        color: '#121A26'
    },
});