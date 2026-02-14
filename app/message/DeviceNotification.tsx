import React, {useState, useCallback} from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    ScrollView, StyleSheet
} from 'react-native';
import {Image} from "@/components/ui/image";
import {router} from "expo-router";
import {scaleFont} from "@/styles/common";
import {Drawer, DrawerBackdrop, DrawerBody, DrawerContent, DrawerFooter} from "@/components/ui/drawer";
import {back} from "@/utils";
import CheckIcon from "@/assets/images/tab1/CheckIcon";
import TriangleIcon from "@/assets/images/common/TriangleIcon";
import RightIcon from "@/assets/images/scene/RightIcon";
import CustomNavBar from "@/components/common/NavBar";
import XSwitch from "@/components/common/XSwitch";
import {debounce, throttle} from "@/utils/debounceThrottle";

const SelectPlatformView = () => {
    const [showDrawer, setShowDrawer] = useState(false);
    const [filter, setFilter] = useState('');
    const [allowAll, setAllowAll] = useState(true);

    const [showManage, setShowManage] = useState(false)

    const [list, setList] = useState([
        {
            name: 'POLYTRON RAIDEN',
            serialNumber: 'Office Area',
            icon: require('@/assets/images/device/raiden.png'),
            select: false
        },
    ])

    const scenes = ['All Scenes', 'VIZZl0 Group', 'Apple Inc'];
    const [selectedScene, setSelectedScene] = useState(scenes[1]);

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
            setAllowAll(value)
        }, 200),
        []
    );

    // 节流处理设备选择
    const throttledHandleSelectDeal = useCallback(
        throttle((i: number) => {
            setList(prev => prev.map((item, index) => {
                if (index === i) {
                    return {
                        ...item,
                        select: !item.select
                    }
                }
                return item
            }))
        }, 150),
        []
    );

    const handleSelectDeal = throttledHandleSelectDeal;

    return (
        <>
            <CustomNavBar
                centerConfig={{
                    type: 'title',
                    title: 'Device Notification',
                }}
                backgroundColor="#fff"
                titleStyle={{ color: '#000' }}

                leftConfig={ {
                    show: true
                }}
                showBorder={false}
                borderColor="#374151"
            />
            <ScrollView className="h-full w-full  " showsVerticalScrollIndicator={false}
                        showsHorizontalScrollIndicator={false} style={{
                backgroundColor: '#fff'
            }}>
                <View className="relative pb-5" style={{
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
                            }}>{selectedScene}</Text>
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
                                        className="absolute  w-52 bg-white rounded-2xl overflow-hidden "
                                        style={{
                                            width: scaleFont(213),
                                            top: scaleFont(30),
                                            left: 0,
                                            backgroundColor: '#fff',
                                            zIndex: 99,
                                            boxShadow: '0 6px 30px 0 rgba(103, 107, 121, 0.25)'

                                        }}>

                                        {
                                            scenes.map((item, index) => {
                                                return (
                                                    <TouchableOpacity 
                                                        key={index} 
                                                        onPress={() => { 
                                                            setSelectedScene(item); 
                                                            setShowManage(false); 
                                                        }}
                                                        className="flex-row items-center justify-between "
                                                        style={{
                                                            height: scaleFont(54),
                                                            paddingLeft: scaleFont(16),
                                                            paddingRight: scaleFont(16),
                                                            backgroundColor: selectedScene === item ? "#f9fafb" : "#fff",
                                                        }}>
                                                        <Text
                                                            className="justify-start text-slate-500  font-bold font-['Roboto'] "
                                                            style={{
                                                                color: selectedScene === item ? "#0066FF" : "#64748B",
                                                                fontWeight: selectedScene === item ? "bold" : "400",
                                                                fontSize: scaleFont(16),
                                                            }}>
                                                            {item}
                                                        </Text>
                                                        <View style={{
                                                            width: scaleFont(16),
                                                            height: scaleFont(16)
                                                        }}>
                                                            {selectedScene === item ? <CheckIcon/> : null}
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
                        className="justify-center text-slate-500  font-bold font-['Roboto'] leading-tight tracking-tight"
                        style={{
                            fontSize: scaleFont(14),
                            marginTop: scaleFont(20)
                        }}>Recommended
                        Scene Name
                    </Text>

                    <View
                        className="bg-white rounded-[20px]   "
                        style={{
                            marginTop: scaleFont(12)
                        }}>

                        <View className=" w-full flex-row justify-between items-center" style={{
                            height: scaleFont(60),
                            paddingRight: scaleFont(16),
                            paddingLeft: scaleFont(16),
                            backgroundColor: "#f9fafb",
                            borderRadius: scaleFont(20)
                        }}>
                            <View className="flex-row items-center ">
                                <Text
                                    className="justify-center text-gray-900  font-medium font-['Roboto']  " style={{
                                    fontSize: scaleFont(16)
                                }}>Allow Notification
                                </Text>

                            </View>

                            <XSwitch value={allowAll} onChange={throttledSetAllowAll} />


                        </View>
                    </View>


                    <View className="device-list " style={{
                        paddingTop: scaleFont(12),
                        paddingBottom: scaleFont(150)
                    }}>
                        {
                            list.map((item, index) => (
                                <TouchableOpacity onPress={() => router.push('/message/CameraNotifications')}
                                                  className="flex flex-row items-center justify-between" key={index}
                                                  style={{
                                                      backgroundColor: "#f9fafb",
                                                      height: scaleFont(74),
                                                      paddingRight: scaleFont(20),
                                                      paddingLeft: scaleFont(20),
                                                      borderRadius: scaleFont(20),
                                                      marginBottom: scaleFont(12)
                                                  }}>
                                    <View className="flex flex-row items-center " style={{
                                        gap: scaleFont(16),
                                    }}>

                                        <View className="w-[26px] h-[32px]" style={{
                                            width: scaleFont(26),
                                            height: scaleFont(32)
                                        }}>
                                            <Image size="none" className="w-full h-full" alt="img"
                                                   source={require('@/assets/images/temp/img_1.png')}/>
                                        </View>
                                        <View>
                                            <Text
                                                className="justify-center text-gray-900 text-sm font-medium font-['Roboto'] mt-1 "
                                                style={{
                                                    fontSize: scaleFont(15)
                                                }}>{item.name}
                                            </Text>
                                            <Text
                                                className="justify-center text-slate-500 text-xs font-normal font-['Roboto']  "
                                                style={{
                                                    fontSize: scaleFont(12),
                                                    marginTop: scaleFont(4),
                                                    color: '#64748B'
                                                }}>hid92356590 | {item.serialNumber}
                                            </Text>
                                        </View>
                                    </View>
                                    <TouchableOpacity onPress={() => handleSelectDeal(index)}
                                                      className="w-5 h-5"
                                                      style={{
                                                          width: scaleFont(16),
                                                          height: scaleFont(16)
                                                      }}
                                    >

                                        <RightIcon/>
                                    </TouchableOpacity>

                                </TouchableOpacity>
                            ))
                        }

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