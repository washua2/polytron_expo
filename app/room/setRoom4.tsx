import React, {useState, useCallback} from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    ScrollView, SafeAreaView, Platform,
} from 'react-native';
import {Image} from "@/components/ui/image";
import {router} from "expo-router";
import {Input, InputField, InputSlot} from "@/components/ui/input";
import BackIcon from "@/assets/icons/BackIcon";
import SearchIcon from "@/assets/icons/SearchIcon";
import NoSelectIcon from "@/assets/images/common/NoSelectIcon";
import SelectIcon from "@/assets/images/common/SelectIcon";
import InviteMembersAdv from "@/assets/images/room/InviteMembersAdv";
import {SvgXml} from "react-native-svg";
import {Box} from "@/components/ui/box";
import {scaleFont} from "@/styles/common";
import {Drawer, DrawerBackdrop, DrawerBody, DrawerContent, DrawerFooter} from "@/components/ui/drawer";
import Constants from "expo-constants";
import {debounce, throttle} from "@/utils/debounceThrottle";

const SelectPlatformView = () => {
    const [searchText, setSearchText] = useState('');
    const [showDrawer, setShowDrawer] = useState(false);
    const [showShareDrawer, setShowShareDrawer] = useState(false);
    const [filter, setFilter] = useState('');
    const [currentStep, setCurrentStep] = useState(4)
    const [selectDeal, setSelectDeal] = useState('1'); //

    const handleConfirm = useCallback(() => {
        setFilter('111')
        setShowDrawer(false)
    }, []);

    const handleReset = useCallback(() => {
        setFilter('')
        setShowDrawer(false)
    }, []);

    const handleNext = useCallback(() => {
        setShowShareDrawer(true)
    }, []);

    // 防抖处理按钮点击事件
    const debouncedHandleConfirm = useCallback(debounce(handleConfirm, 300), [handleConfirm]);
    const debouncedHandleReset = useCallback(debounce(handleReset, 300), [handleReset]);
    const debouncedHandleNext = useCallback(debounce(handleNext, 300), [handleNext]);

    // 节流处理抽屉开关
    const throttledSetShowDrawer = useCallback(throttle((show: boolean) => {
        setShowDrawer(show);
    }, 500), []);

    const throttledSetShowShareDrawer = useCallback(throttle((show: boolean) => {
        setShowShareDrawer(show);
    }, 500), []);

    return (
        <View className="h-full w-full bg-white ">
            <SafeAreaView style={{
                paddingTop: Platform.OS === 'android' ? Constants.statusBarHeight : 0,
                backgroundColor: 'transparent'
            }}>
            </SafeAreaView>
            <View className="pl-6 pr-6" style={{
                paddingTop: scaleFont(70),
            }}>
                <View style={{
                    width: scaleFont(11, 4),
                    height: scaleFont(14, 4)
                }}>
                    <Image className="w-full h-full" source={require('@/assets/images/temp/img_1.png')} alt="image"/>
                </View>

                <Text
                    className="justify-center text-gray-900  font-bold font-['Roboto']  "
                    style={{
                        marginTop: scaleFont(20),
                        fontSize: scaleFont(24)
                    }}
                >Invite Members to Use
                </Text>
                <Text
                    className="justify-center text-gray-900  font-bold font-['Roboto']  "
                    style={{
                        marginTop: scaleFont(4),
                        fontSize: scaleFont(24)
                    }}
                >(It) Together
                </Text>

                <View style={{
                    width: scaleFont(335),
                    height: scaleFont(144),
                    marginTop: scaleFont(14)
                }}>
                    <Image className="w-full h-full" source={require('@/assets/images/room/img.png')} alt="image"/>

                    {/*<InviteMembersAdv/>*/}
                </View>


            </View>
            <View className="text-center absolute w-full left-0  bottom-5 items-center justify-center  ">
                <Text
                    className="text-center justify-center text-slate-400 text-base font-normal font-['Roboto']  "
                    style={{
                        fontSize: scaleFont(15)
                    }}>
                    {currentStep}/4
                </Text>
                <TouchableOpacity
                    onPress={() => throttledSetShowDrawer(true)}
                    className="w-[90%] h-14 p-2 bg-slate-100 rounded-[42px] inline-flex justify-center items-center gap-2.5 mt-4"
                    style={{
                        marginTop: scaleFont(18),
                        height: scaleFont(56)
                    }}>
                    <Text
                        className="text-center justify-start text-gray-900 text-base font-bold font-['Roboto'] "
                        style={{
                            fontSize: scaleFont(16)
                        }}>Do not share for now
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity
                    onPress={debouncedHandleNext}
                    className="w-[90%] h-14 p-2 bg-gray-900 rounded-[32px] inline-flex justify-center items-center gap-2.5 "
                    style={{
                        marginTop: scaleFont(12),
                        height: scaleFont(56)
                    }}>
                    <Text
                        className="text-center justify-start text-white text-base font-bold font-['Roboto'] "
                        style={{
                            fontSize: scaleFont(16)
                        }}>
                        Share this home
                    </Text>
                </TouchableOpacity>
            </View>


            <Drawer
                isOpen={showDrawer}
                size="none"
                anchor="bottom"
                isKeyboardDismissable={true}
                onClose={() => {
                    throttledSetShowDrawer(false);
                }}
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
                                Do Not Share For Now
                            </Text>

                            <Text
                                className="text-center justify-start text-gray-900 text-sm font-normal font-['Roboto']  "
                                style={{
                                    fontSize: scaleFont(14),
                                    lineHeight: scaleFont(21),
                                    marginTop: scaleFont(24),
                                }}>
                                During the device addition process, no more prompts
                                to share the home will appear. You can configure this
                                later in Home Management on the homepage.
                            </Text>

                            <View className="flex w-full flex-row items-center justify-between gap-2 mt-8 " style={{
                                marginTop: scaleFont(55)
                            }}>
                                <TouchableOpacity onPress={debouncedHandleReset}
                                                  className="w-36 h-11 relative bg-slate-100 rounded-[48px]  items-center justify-center"
                                                  style={{
                                                      width: scaleFont(36, 4),
                                                      height: scaleFont(11, 4)
                                                  }}>
                                    <Text
                                        className="justify-center text-gray-900  font-bold font-['Roboto'] " style={{
                                        fontSize: scaleFont(16)
                                    }}>
                                        Keep Prompting
                                    </Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    className="w-36 h-11 relative bg-gray-900 rounded-[48px] items-center justify-center"
                                    style={{
                                        width: scaleFont(36, 4),
                                        height: scaleFont(11, 4)
                                    }}
                                    onPress={debouncedHandleConfirm}>
                                    <Text
                                        className="text-center justify-center text-white font-bold font-['Roboto']"
                                        style={{
                                            fontSize: scaleFont(16)
                                        }}>
                                        No more prompts
                                    </Text>
                                </TouchableOpacity>
                            </View>

                        </View>

                    </DrawerBody>
                </DrawerContent>
            </Drawer>

            <Drawer
                isOpen={showShareDrawer}
                size="none"
                anchor="bottom"
                isKeyboardDismissable={true}
                onClose={() => {
                    throttledSetShowShareDrawer(false);
                }}
            >
                <DrawerBackdrop className=""/>
                <DrawerContent className="rounded-t-lg pt-0 " style={{
                    borderTopLeftRadius: 24,
                    borderTopRightRadius: 24,
                }}>
                    <DrawerBody className="  bg-white pt-0 pb-0">
                        <View className="items-center justify-center">
                            <Box data-layer="Divider" className="Divider w-10 h-1.5 bg-gray-200 rounded-full "></Box>

                            <Text
                                className="text-center justify-center text-gray-900 text-base font-bold font-['Roboto'] mt-5"
                                style={{
                                    fontSize: scaleFont(16)
                                }}>Please
                                Select Member Permissions
                            </Text>


                            <View className="pb-6 ">
                                <TouchableOpacity onPress={() => setSelectDeal('1')}
                                                  style={{
                                                      backgroundColor: selectDeal === '1'?'#f9fafb':'#fff',
                                                  }}
                                                  className="flex w-full flex-row items-center justify-between gap-2 mt-8 p-4 rounded-2xl">
                                    <View>
                                        <Text
                                            className="justify-center text-gray-900  font-bold font-['Roboto']  "
                                            style={{
                                                fontSize: scaleFont(14)
                                            }}>
                                            Member
                                        </Text>
                                        <Text
                                            className="justify-center text-slate-500  font-normal font-['Roboto'] w-[267px] max-w-[267px] mt-1"
                                            style={{
                                                fontSize: scaleFont(14),
                                            }}>
                                            Can use smart devices in the scene
                                        </Text>
                                    </View>

                                    <View className="mr-2">

                                        <View className="w-5 h-5">
                                            {selectDeal === '1' ? <SelectIcon/> : <NoSelectIcon/>}
                                        </View>
                                    </View>
                                </TouchableOpacity>

                                <TouchableOpacity onPress={() => setSelectDeal('2')}
                                    className="flex w-full flex-row items-center justify-between gap-2 mt-8 p-4 rounded-2xl " style={{
                                        backgroundColor: selectDeal === '2'?'#f9fafb':'#fff',
                                }}>
                                    <View>
                                        <Text
                                            className="justify-center text-gray-900  font-bold font-['Roboto']  "
                                            style={{
                                                fontSize: scaleFont(14),
                                            }}>
                                            Administrator
                                        </Text>
                                        <Text
                                            className="justify-center text-slate-500  font-normal font-['Roboto']  mt-1 max-w-[267px]"
                                            style={{
                                                fontSize: scaleFont(14),
                                            }}>
                                            In addition to using devices, you can bind
                                            and delete devices, add and remove
                                            members, modify member permissions,
                                            and manage scenes.
                                        </Text>
                                    </View>

                                    <View  className="mr-2">
                                        <View className="w-5 h-5">
                                            {selectDeal === '2' ? <SelectIcon/> : <NoSelectIcon/>}
                                        </View>
                                    </View>
                                </TouchableOpacity>
                            </View>


                            <TouchableOpacity onPress={() => {
                                if (router.canGoBack()) {
                                    router.dismissAll();
                                }
                                router.replace('/tabs/tab1')
                            }}
                                className="w-[90%] h-14 p-2 bg-gray-900 rounded-[42px] inline-flex justify-center items-center gap-2.5"
                                style={{
                                    height: scaleFont(56),
                                    marginTop: scaleFont(46)
                                }}>
                                <Text
                                    className="text-center justify-start text-white text-base font-bold font-['Roboto'] leading-snug"
                                    style={{
                                        fontSize: scaleFont(16)
                                    }}>Confirm
                                </Text>
                            </TouchableOpacity>
                        </View>

                    </DrawerBody>
                </DrawerContent>
            </Drawer>

        </View>
    );
};

export default SelectPlatformView;
