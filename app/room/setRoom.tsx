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
import {SvgXml} from "react-native-svg";
import {Box} from "@/components/ui/box";
import {scaleFont} from "@/styles/common";
import {Drawer, DrawerBackdrop, DrawerBody, DrawerContent} from "@/components/ui/drawer";
import Constants from "expo-constants";
import CloseIcon3 from "@/assets/svg/common/CloseIcon3.svg";
import {debounce, throttle} from "@/utils/debounceThrottle";

const SelectPlatformView = () => {
    const [showDrawer, setShowDrawer] = useState(false);
    const [currentStep, setCurrentStep] = useState(1)
    const [showErrorTips, setShowErrorTips] = useState('')

    const handleConfirm = useCallback(() => {
        setShowErrorTips('This room already exists')
        setTimeout(() => {
            setShowErrorTips('')
        }, 2000)
        setShowDrawer(false)
    }, []);

    const handleReset = useCallback(() => {
        setShowDrawer(false)
    }, []);

    const handleNext = useCallback(() => {
        router.push('/room/setRoom2')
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
            <View className=" relative pl-5 pr-5 " style={{
                paddingTop: scaleFont(70),
                paddingLeft: scaleFont(20),
                paddingRight: scaleFont(20),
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
                >Set Up a Scene
                </Text>
                <Text
                    className="justify-center text-gray-900 text-base font-bold font-['Roboto']  "
                    style={{
                        marginTop: scaleFont(12),
                        fontSize: scaleFont(16)
                    }}
                >2816245369
                </Text>

                <View className="w-full flex-row items-center flex-wrap  " style={{
                    marginTop: scaleFont(36),
                    gap: scaleFont(14)
                }}>
                    {
                        ['Backyard','Restaurant','Office'].map((item, index) => (
                            <TouchableOpacity
                                key={index}
                                className="w-24 h-10 relative bg-gray-50 rounded-[48px]  items-center justify-center mb-3"
                                style={{
                                    minWidth: scaleFont(24, 4),
                                    height: scaleFont(10, 4),
                                    marginBottom: scaleFont(12)
                                }}>
                                <Text
                                    className="justify-center text-gray-900 text-sm font-bold font-['Roboto'] " style={{
                                    fontSize: scaleFont(14),
                                }}>{item}
                                </Text>
                            </TouchableOpacity>
                        ))
                    }
                    <TouchableOpacity
                        className="w-24 h-10 relative bg-gray-900 rounded-[48px]    outline-offset-[-1px] items-center justify-center "
                        style={{
                            width: scaleFont(24, 4),
                            height: scaleFont(10, 4),
                        }}>
                        <Text
                            className="justify-center text-white text-sm font-bold font-['Roboto'] leading-tight"
                            style={{
                                fontSize: scaleFont(12),
                            }}>Workshop
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => throttledSetShowDrawer(true)}
                        className="w-36 h-10 relative bg-gray-50 rounded-[48px]   flex-row items-center justify-center gap-1 "
                        style={{
                            minWidth: scaleFont(24, 4),
                            height: scaleFont(10, 4),
                        }}>

                        <View className="w-3 h-3"
                              style={{
                                  width: scaleFont(10),
                                  height: scaleFont(10),
                              }}>
                            <SvgXml xml='<svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clip-path="url(#clip0_1_28115)">
                                <path d="M5.66821 8.7006C5.66821 9.0694 5.36921 9.36837 5.00079 9.36837C4.6316 9.36837 4.33261 9.0694 4.33261 8.7006V1.28888C4.33261 0.920091 4.6316 0.621094 5.00079 0.621094C5.36921 0.621094 5.66821 0.920081 5.66821 1.28888V8.7006ZM8.70643 4.32696C9.0756 4.32696 9.37458 4.62595 9.37458 4.99475C9.37458 5.36354 9.0756 5.66253 8.70643 5.66253H1.29441C0.925963 5.66253 0.626953 5.36354 0.626953 4.99475C0.626953 4.62595 0.925953 4.32696 1.29441 4.32696H8.70643Z" fill="#0065FD"/>
                            </g>
                            <defs>
                                <clipPath id="clip0_1_28115">
                                    <rect width="10" height="10" fill="white"/>
                                </clipPath>
                            </defs>
                        </svg>' width="100%" height="100%"/>
                        </View>
                        <Text
                            className="justify-center  font-normal font-['Roboto'] "
                            style={{
                                fontSize: scaleFont(12),
                                color: "#0065FD"
                            }}>Create a room
                        </Text>
                    </TouchableOpacity>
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
                    <DrawerBody className="px-3  bg-white pt-0 ">
                        <View className="items-center justify-center">
                            <Box data-layer="Divider" className="Divider w-10 h-1.5 bg-gray-200 rounded-full "></Box>

                            <Text
                                className="text-center justify-center text-gray-900 text-base  font-['Roboto'] font-bold "
                                style={{
                                    fontSize: scaleFont(18),
                                    marginTop: scaleFont(20)
                                }}>
                                Create a Rooma Room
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
                                        placeholder="Please enter the room name"
                                        style={{
                                            fontSize: scaleFont(14),
                                        }}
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
                                        className="justify-center text-gray-900 text-base font-bold font-['Roboto'] leading-tight"
                                        style={{
                                            fontSize: scaleFont(16),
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
                                    onPress={debouncedHandleConfirm}>
                                    <Text
                                        className="text-center justify-center text-base-primary-foreground text-white font-bold font-['Roboto'] leading-tight"
                                        style={{
                                            fontSize: scaleFont(16),
                                        }}>Confirm
                                    </Text>
                                </TouchableOpacity>
                            </View>

                        </View>
                    </DrawerBody>
                </DrawerContent>
            </Drawer>

            {
                showErrorTips ? <View className=' absolute t-0 left-0 w-full h-full items-center justify-center z-999'>
                    <View className="w-32 h-28 bg-gray-900/60 rounded-2xl backdrop-blur-sm items-center justify-center"
                          style={{
                              backgroundColor: '#121A2699',
                              width: scaleFont(136),
                              height: scaleFont(118),
                              padding: scaleFont(12),
                          }}>
                        <CloseIcon3/>
                        <Text
                            className="text-center justify-center text-white font-medium font-['Roboto'] leading-tight"
                            style={{
                                fontSize: scaleFont(14),
                                marginTop: scaleFont(8),
                            }}>{showErrorTips}
                        </Text>
                    </View>
                </View> : null
            }
        </View>
    );
};

export default SelectPlatformView;
