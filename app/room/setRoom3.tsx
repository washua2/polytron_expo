import React, {useState, useCallback} from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    ScrollView, SafeAreaView, Platform
} from 'react-native';
import {Image} from "@/components/ui/image";
import {router} from "expo-router";
import {Input, InputField, InputSlot} from "@/components/ui/input";
import BackIcon from "@/assets/icons/BackIcon";
import SearchIcon from "@/assets/icons/SearchIcon";
import {SvgXml} from "react-native-svg";
import XSwitch from "@/components/common/XSwitch";
import {Box} from "@/components/ui/box";
import {scaleFont} from "@/styles/common";
import {Drawer, DrawerBackdrop, DrawerBody, DrawerContent, DrawerFooter} from "@/components/ui/drawer";
import Constants from "expo-constants";
import {debounce, throttle} from "@/utils/debounceThrottle";
const SelectPlatformView = () => {
    const [searchText, setSearchText] = useState('');
    const [showDrawer, setShowDrawer] = useState(false);
    const [filter, setFilter] = useState('');
    const [currentStep,setCurrentStep] = useState(3)
    const [isEnabled, setIsEnabled] = useState(false);
    const handleConfirm = useCallback(() => {
        setFilter('111')
        setShowDrawer(false)
    }, []);

    const handleReset = useCallback(() => {
        setFilter('')
        setShowDrawer(false)
    }, []);

    const handleNext = useCallback(() => {
        router.push('/room/setRoom4')
    }, []);

    // 防抖处理按钮点击事件
    const debouncedHandleConfirm = useCallback(debounce(handleConfirm, 300), [handleConfirm]);
    const debouncedHandleReset = useCallback(debounce(handleReset, 300), [handleReset]);
    const debouncedHandleNext = useCallback(debounce(handleNext, 300), [handleNext]);

    // 节流处理抽屉开关
    const throttledSetShowDrawer = useCallback(throttle((show: boolean) => {
        setShowDrawer(show);
    }, 500), []);

    return (
        <View className="h-full w-full bg-white ">
            <SafeAreaView style={{
                paddingTop: Platform.OS === 'android' ? Constants.statusBarHeight : 0,
                backgroundColor: 'transparent'
            }}>
            </SafeAreaView>
            <View className="pl-6 pr-6 " style={{
                paddingTop: scaleFont(70),
            }}>
                <View style={{
                    width: scaleFont(11, 4),
                    height: scaleFont(14, 4)
                }}>
                    <Image className="w-full h-full" source={require('@/assets/images/temp/img_1.png')} alt="image"/>
                </View>

                <Text
                    className="justify-center text-gray-900 text-2xl font-bold font-['Roboto']  "
                    style={{
                        marginTop: scaleFont(20),
                        fontSize: scaleFont(24)
                    }}
                >Set the name
                </Text>
                <Text
                    className="justify-center text-slate-500 text-sm font-normal font-['Roboto'] mt-3 " style={{
                        fontSize: scaleFont(14)
                }}>Add
                    this device to an existing scene
                </Text>
                <View className="mt-6 w-full flex-row justify-between items-center">
                    <View className="flex-row items-center ">
                        <View style={{
                            width: scaleFont(38),
                            height: scaleFont(33),
                            marginRight: scaleFont(4)
                        }}>
                            <SvgXml xml='<svg width="38" height="33" viewBox="0 0 38 33" fill="none" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
                        <rect width="38" height="33" fill="url(#pattern0_1_28247)"/>
                        <defs>
                            <pattern id="pattern0_1_28247" patternContentUnits="objectBoundingBox" width="1" height="1">
                                <use xlink:href="#image0_1_28247" transform="matrix(0.010101 0 0 0.0116315 0 -0.00596878)"/>
                            </pattern>
                            <image id="image0_1_28247" width="99" height="87" preserveAspectRatio="none" xlink:href="data:image/png;base64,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"/>
                        </defs>
                    </svg>' width="100%" height="100%" />
                        </View>
                        <Text
                            className="justify-center text-gray-900  font-bold font-['Roboto']  " style={{
                                fontSize: scaleFont(15)
                        }}>Leave home
                        </Text>

                        <View style={{
                            width: scaleFont(18),
                            height: scaleFont(18),
                            marginLeft: scaleFont(8)
                        }}>
                            <SvgXml xml='<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect width="18" height="18" rx="9" fill="#F8FAFC"/>
                            <path d="M7.7793 5.83099L10.3873 8.43899C10.6953 8.74699 10.6953 9.25099 10.3873 9.55899L7.7793 12.167" stroke="#64748B" stroke-width="1.6" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>' width="100%" height="100%" />
                        </View>


                    </View>

                    <View>
                        <XSwitch value={isEnabled} onChange={(v: boolean)=> setIsEnabled(v)} />
                    </View>


                </View>




            </View>
            <View className="text-center absolute w-full left-0  bottom-5 items-center justify-center  ">
                <Text
                    className="text-center justify-center text-slate-400 text-base font-normal font-['Roboto']  ">
                    {currentStep}/4
                </Text>
                <TouchableOpacity
                    onPress={debouncedHandleNext}
                    className="w-[90%] h-14 p-2 bg-gray-900 rounded-[32px] inline-flex justify-center items-center gap-2.5 mt-5"
                    style={{
                        height: scaleFont(56)
                    }}>
                    <Text
                        className="text-center justify-start text-white  font-bold font-['Roboto'] " style={{
                        fontSize: scaleFont(16)
                    }}>Next
                        Step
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
                    <DrawerBody className="px-3  bg-white pt-0">
                        <View className="items-center justify-center">
                            <Box data-layer="Divider" className="Divider w-10 h-1.5 bg-gray-200 rounded-full "></Box>

                            <Text
                                className="text-center justify-center text-gray-900 text-base  font-['Roboto'] font-bold mt-5">
                                Create a Room
                            </Text>

                            <View className="mt-5 w-full">
                                <Input
                                    className="w-full relative bg-gray-50 rounded-[73px] overflow-hidden"
                                    variant="outline"
                                    size="md"
                                    isDisabled={false}
                                    isReadOnly={false}
                                    style={{
                                        height: scaleFont(48),
                                    }}
                                >
                                    <InputField
                                        className=" justify-start text-gray-900 text-sm font-normal font-['Roboto'] rounded-[73px]"
                                        placeholderClassName="justify-start text-slate-400 text-sm font-normal font-['Roboto']"
                                        placeholder="Please enter the room name"
                                    />
                                </Input>
                            </View>

                            <View className="flex w-full flex-row items-center justify-between gap-2 mt-8 ">
                                <TouchableOpacity onPress={debouncedHandleReset}
                                                  className="w-36 h-11 relative bg-slate-100 rounded-[48px]  items-center justify-center"
                                                  style={{
                                                      width: scaleFont(36, 4),
                                                      height: scaleFont(11, 4)
                                                  }}>
                                    <Text
                                        className="justify-center text-gray-900 text-base font-bold font-['Roboto'] leading-tight">
                                        Cancel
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
                                        className="text-center justify-center text-base-primary-foreground text-white font-bold font-['Roboto'] leading-tight">Confirm
                                    </Text>
                                </TouchableOpacity>
                            </View>

                        </View>

                    </DrawerBody>
                    <DrawerFooter>

                    </DrawerFooter>
                </DrawerContent>
            </Drawer>
        </View>
    );
};

export default SelectPlatformView;
