import React, {useState, useCallback} from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    ScrollView, StyleSheet, Alert
} from 'react-native';
import {Image} from "@/components/ui/image";
import {router} from "expo-router";
import {Input, InputField, InputSlot} from "@/components/ui/input";
import BackIcon from "@/assets/icons/BackIcon";
import SearchIcon from "@/assets/icons/SearchIcon";
import {SvgXml} from "react-native-svg";
import {Box} from "@/components/ui/box";
import {scaleFont} from "@/styles/common";
import {Drawer, DrawerBackdrop, DrawerBody, DrawerContent, DrawerFooter} from "@/components/ui/drawer";
import {back} from "@/utils";
import CheckIcon from "@/assets/images/tab1/CheckIcon";
import TriangleIcon from "@/assets/images/common/TriangleIcon";
import DoorIcon from "@/assets/images/common/DoorIcon";
import Img1 from "@/assets/images/message/Img1";
import Img2 from "@/assets/images/message/Img2";
import CustomNavBar from "@/components/common/NavBar";
import {Bell} from "lucide-react-native";
import XSwitch from "@/components/common/XSwitch";
import {debounce, throttle} from "@/utils/debounceThrottle";

const SelectPlatformView = () => {
    const [searchText, setSearchText] = useState('');
    const [showDrawer, setShowDrawer] = useState(false);
    const [filter, setFilter] = useState('');
    const [currentStep, setCurrentStep] = useState(3)
    const [allowBar, setAllowBar] = useState(true);

    const [currentTab, setCurrentTab] = useState(1);
    const [showManage, setShowManage] = useState(false)

    const [receivedList, setReceivedList] = useState([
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
    ])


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
    const throttledSetAllowBar = useCallback(
        throttle((value: boolean) => {
            setAllowBar(value)
        }, 200),
        []
    );

    // 节流处理列表项切换
    const throttledUpdateReceivedList = useCallback(
        throttle((index: number, value: boolean) => {
            setReceivedList(prev => {
                const next = [...prev];
                next[index] = {...next[index], selected: value};
                return next;
            });
        }, 150),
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
                    title: 'System Notification',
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
                        className="  bg-white rounded-[20px] "
                        style={{
                            marginTop: scaleFont(12),
                            paddingRight: scaleFont(20),
                            paddingLeft: scaleFont(20),
                            paddingTop: scaleFont(20),
                            paddingBottom: scaleFont(28),
                        }}>
                        <View className="w-full flex-row justify-between items-center ">
                            <View className=" " style={{
                                maxWidth: '80%'
                            }}>
                                <Text
                                    className=" justify-center text-gray-900 font-medium font-['Roboto'] leading-tight tracking-tight text-nowrap"
                                    style={{
                                        fontSize: scaleFont(14)
                                    }}>Notification bar
                                </Text>
                                <Text className="text-nowrap" style={{
                                    fontSize: scaleFont(12),
                                    color: '#64748B',
                                    marginTop: scaleFont(4)
                                }}>
                                    Allow displaying on system's lock screen,
                                </Text>
                                <Text style={{
                                    fontSize: scaleFont(12),
                                    color: '#64748B',
                                }}>
                                    notification center, etc.
                                </Text>
                            </View>

                            <XSwitch value={allowBar} onChange={throttledSetAllowBar}/>
                        </View>

                        <View className="w-full flex-row items-center justify-around" style={{
                            marginTop: scaleFont(30),
                        }}>
                            <View>
                                <View className='w-full items-center justify-center'>
                                    <View style={{
                                        width: scaleFont(86),
                                        height: scaleFont(90)
                                    }}>
                                        {/*<Img1/>*/}
                                        <Image size="none" source={require('@/assets/images/message/img.png')} className="w-full h-full" alt='img'></Image>
                                    </View>
                                </View>
                                <Text
                                    className="justify-center  text-slate-500  font-normal font-['Roboto']  tracking-tight "
                                    style={{
                                        fontSize: scaleFont(12),
                                        marginTop: scaleFont(5)
                                    }}>System's
                                    lock screen
                                </Text>
                            </View>
                            <View>
                                <View className='w-full items-center justify-center'>
                                    <View style={{
                                        width: scaleFont(86),
                                        height: scaleFont(90)
                                    }}>
                                        {/*<Img2/>*/}
                                        <Image size="none" source={require('@/assets/images/message/img_1.png')} className="w-full h-full" alt='img'></Image>
                                    </View>
                                </View>
                                <Text
                                    className="justify-center text-slate-500 text-right font-normal font-['Roboto']  tracking-tight "
                                    style={{
                                        fontSize: scaleFont(12),
                                        marginTop: scaleFont(5)
                                    }}>Notification
                                    center
                                </Text>
                            </View>

                        </View>


                    </View>

                    <Text
                        className="justify-center text-slate-500 text-sm font-medium font-['Roboto'] leading-tight tracking-tight"
                        style={{
                            fontSize: scaleFont(14),
                            marginTop: scaleFont(24),
                            marginBottom: scaleFont(12),
                        }}>Received content
                    </Text>


                    <View
                        className="   rounded-[20px]  "
                        style={{
                            backgroundColor: '#f9fafb'
                        }}>

                        {
                            receivedList.map((item, index) => (
                                <View className=" w-full flex-row justify-between items-center" key={index} style={{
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
                                            }}>{item.name}
                                        </Text>
                                        <Text numberOfLines={1} style={{
                                            fontSize: scaleFont(12),
                                            color: '#64748B',
                                        }}>
                                            {item.desc}
                                        </Text>

                                    </View>

                                    <XSwitch value={item.selected}
                                             onChange={(v: boolean) => throttledUpdateReceivedList(index, v)}/>

                                </View>
                            ))
                        }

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
