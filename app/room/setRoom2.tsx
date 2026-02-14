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
import {SvgXml} from "react-native-svg";
import {Box} from "@/components/ui/box";
import {scaleFont} from "@/styles/common";
import {Drawer, DrawerBackdrop, DrawerBody, DrawerContent, DrawerFooter} from "@/components/ui/drawer";
import Constants from "expo-constants";
import {debounce, throttle} from "@/utils/debounceThrottle";

const SelectPlatformView = () => {
    const [searchText, setSearchText] = useState('');
    const [showDrawer, setShowDrawer] = useState(false);
    const [filter, setFilter] = useState('');
    const [currentStep,setCurrentStep] = useState(2)

    const handleConfirm = useCallback(() => {
        setFilter('111')
        setShowDrawer(false)
    }, []);

    const handleReset = useCallback(() => {
        setFilter('')
        setShowDrawer(false)
    }, []);

    const handleNext = useCallback(() => {
        router.push('/room/setRoom3')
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
                    className="justify-center text-gray-900 text-2xl font-bold font-['Roboto']  "
                    style={{
                        marginTop: scaleFont(20),
                        fontSize: scaleFont(24)
                    }}
                >Set the name
                </Text>
                <View className="mt-5 w-full">
                    <Input
                        className="w-full relative bg-gray-50 rounded-[73px] overflow-hidden border-0"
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
                            style={{
                                fontSize: scaleFont(14),
                                paddingLeft: scaleFont(20)
                            }}
                        />
                    </Input>
                </View>




            </View>

            <View className="text-center absolute  left-0  bottom-5 items-center justify-center  " style={{
                width: '100%'
            }}>
                <Text
                    className="text-center justify-center text-slate-400 text-base font-normal font-['Roboto']  ">
                    {currentStep}/4
                </Text>
                <TouchableOpacity
                    onPress={debouncedHandleNext}
                    className="w-[90%] h-14 p-2 bg-gray-900 rounded-[32px] inline-flex justify-center items-center gap-2.5 mt-5"
                    style={{
                        height: scaleFont(56),
                    }}
                >
                    <Text
                        className="text-center justify-start text-white text-base font-bold font-['Roboto'] leading-snug">Next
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
