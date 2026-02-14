import React, {useEffect, useState, useCallback} from 'react';
import {Box} from "@/components/ui/box";
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ScrollView, Platform, SafeAreaView,
} from 'react-native';
import {Image} from "@/components/ui/image";
import {Button} from "@/components/ui/button";
import {router} from "expo-router";
import {Toast, ToastTitle, useToast} from "@/components/ui/toast";
import ConnectFail from "@/assets/images/device/ConnectFail";
import ConnectIng from "@/assets/images/device/ConnectIng";
import ConnectOk from "@/assets/images/device/ConnectOk";
import CloseIcon from "@/assets/images/common/CloseIcon";
import {Drawer, DrawerBackdrop, DrawerBody, DrawerContent, DrawerFooter} from "@/components/ui/drawer";
import {scaleFont} from "@/styles/common";
import Constants from "expo-constants";
import {RadarPulse} from "@/components/common/RadarPulse";
import PhoneSvg from '@/assets/svg/Phone.svg';
import { debounce, throttle } from '@/utils/debounceThrottle';
const GetConnectContent = ({status, progress}: { status: 'loading' | 'success' | 'error', progress: number }) => {
    if (status === 'success') {
        return (
            <Box className={'mt-10 w-[100%] h-[50vh] items-center justify-center'}>
                <View className="w-20 h-20" style={{
                    width: scaleFont(80),
                    height: scaleFont(80)
                }}>
                    <ConnectOk></ConnectOk>
                </View>
                <Box className="mt-[75px]">
                    <Text data-layer=""
                          className=" text-center justify-center text-gray-900  font-bold font-['Roboto']   "
                          style={{
                              fontSize: scaleFont(24)
                          }}>Device
                        connected
                    </Text>
                    <Text data-layer="Title"
                          className="Title text-center justify-center text-gray-900  font-bold font-['Roboto']   "
                          style={{
                              fontSize: scaleFont(24),
                              marginTop: scaleFont(8)
                          }}>successfully
                    </Text>
                </Box>
            </Box>
        )
    }

    if (status === 'error') {
        return (
            <Box className={'mt-10 w-[100%] h-[50vh] items-center justify-center'}>

                <View className="w-20 h-20" style={{
                    width: scaleFont(80),
                    height: scaleFont(80)
                }}>
                    <ConnectFail></ConnectFail>
                </View>
                <Box className="mt-[75px]">
                    <Text data-layer="Title"
                          className="Title text-center justify-center text-gray-900  font-bold font-['Roboto'] leading-9 tracking-tight"
                          style={{
                              fontSize: scaleFont(24),
                              marginTop: scaleFont(75)
                          }}>Failed
                        to transfer information
                    </Text>
                    <Text data-layer="Title"
                          className="Title text-center justify-center text-gray-900  font-bold font-['Roboto']  "
                          style={{
                              fontSize: scaleFont(24)
                          }}>to
                        the device
                    </Text>
                    <Text data-layer="Title"
                          className="Title text-center justify-centertext-sm font-normal font-['Roboto'] text-red-500 mt-2"
                          style={{
                              lineHeight: 21,
                              fontSize: scaleFont(14),
                              marginTop: scaleFont(16)
                          }}>Please
                        keep your phone as close to the
                    </Text>
                    <Text data-layer="Title"
                          style={{
                              lineHeight: 21,
                              fontSize: scaleFont(14),
                          }}
                          className="Title text-center justify-centertext-sm font-normal font-['Roboto'] leading-tight tracking-tight  text-red-500">
                        device as possible and try again.
                    </Text>
                </Box>
            </Box>
        )
    }

    return (
        <Box className={'mt-10 w-[100%] h-[50vh] items-center justify-center'}>
            <View className="w-[203px] h-[203px] relative items-center justify-center" style={{
                width: scaleFont(203),
                height: scaleFont(203)
            }}>
            {/*    <ConnectIng></ConnectIng>*/}
                <RadarPulse size={203} dotSize={72} color="#0065fd" waves={5} durationMs={2800} backgroundRings={4} />
                <View className="absolute w-full h-full items-center justify-center">
                    <PhoneSvg width={scaleFont(42)} height={scaleFont(42)}></PhoneSvg>
                </View>
            </View>
            <Box className="mt-[34px]">
                <Text data-layer="Title"
                      className="Title text-center justify-center text-gray-900  font-bold font-['Roboto'] "
                      style={{
                          fontSize: scaleFont(24)
                      }}>Transferring information
                </Text>
                <Text data-layer="Title"
                      className="Title text-center justify-center text-gray-900  font-bold font-['Roboto']  "
                      style={{
                          fontSize: scaleFont(24)
                      }}>to the device: {progress}%
                </Text>

                <Text data-layer="Title"
                      style={{
                          fontSize: scaleFont(14),
                          marginTop: scaleFont(16)
                      }}
                      className="Title text-center justify-center text-slate-500 text-sm font-normal font-['Roboto'] leading-tight tracking-tight mt-2">Please keep your phone as close to
                </Text>
                <Text data-layer="Title"
                      style={{
                          fontSize: scaleFont(14)
                      }}
                      className="Title text-center justify-center text-slate-500 text-sm font-normal font-['Roboto']  ">the
                    device as possible.
                </Text>
            </Box>
        </Box>
    )
};
const VerifyCode = () => {
    const [code, setCode] = useState<string[]>(['', '', '', '']);
    const [isResending, setIsResending] = useState(false);

    const [connectStatus, setConnectStatus] = useState<'loading' | 'success' | 'error'>('error');
    const [progress, setProgress] = useState<number>(0);
    const toast = useToast();
    const [showDrawer, setShowDrawer] = useState(false);

    const showError = (message: string) => {
        toast.show({
            placement: 'top',
            render: ({id}) => (
                <Toast nativeID={id} variant="accent" action="error">
                    <ToastTitle>{message || '请求失败'}</ToastTitle>
                </Toast>
            )
        });
    };
    let timer: any = null;

    useEffect(() => {
        // setTimeout(()=>{
        //     startConnect()
        // },2000)
    }, [])


    // 节流的连接开始函数
    const throttledStartConnect = useCallback(
        throttle(() => {
            if (timer) {
                clearInterval(timer);
                timer = null;
            }
            setConnectStatus('loading');
            setProgress(0);
            timer = setInterval(() => {
                setProgress(prevProgress => {
                    const newProgress = prevProgress + 1;
                    if (newProgress >= 100) {
                        clearInterval(timer);
                        timer = null;
                        setConnectStatus('success');
                    }
                    return newProgress;
                });
            }, 20);
        }, 1000),
        [timer]
    );

    const startConnect = () => {
        throttledStartConnect();
    };


    // 防抖的确认按钮点击处理
    const debouncedHandleConfirm = useCallback(
        debounce(() => {
            if (connectStatus == 'success') {
                router.push('/room/setRoom')
            } else {
                startConnect()
            }
        }, 300),
        [connectStatus]
    );

    // 确认按钮点击
    const handleConfirm = () => {
        debouncedHandleConfirm();
    };

    // 防抖的退出处理
    const debouncedHandleExit = useCallback(
        debounce(() => {
            setShowDrawer(false)
            router.back()
        }, 300),
        []
    );

    const handleExit = () => {
        debouncedHandleExit();
    }

    return (
        <View className="bg-white h-full">
            <SafeAreaView style={{
                paddingTop: Platform.OS === 'android' ? Constants.statusBarHeight : 0,
                backgroundColor: 'transparent'
            }}>
            </SafeAreaView>
            <View className="flex-1 relative">

                <Box className="flex flex-row items-center justify-between w-100vw h-[56px] p-4">
                    <TouchableOpacity onPress={() => setShowDrawer(true)}>
                        <View className="w-[24px] h-[24px]">
                            <CloseIcon></CloseIcon>
                        </View>
                    </TouchableOpacity>
                    <Text data-layer="Title"
                          className="Title text-center justify-center text-gray-900 text-lg font-bold font-['Roboto'] leading-7 tracking-tight" style={{
                              fontSize: scaleFont(18)
                    }}>
                        Connect The Device
                    </Text>
                    <Box style={{
                        width: scaleFont(24),
                    }}></Box>
                </Box>

                <GetConnectContent status={connectStatus} progress={progress}/>
            </View>
            <View className="absolute bottom-5 w-full items-center justify-center">
                <TouchableOpacity onPress={handleConfirm}
                                  className="w-80 p-2 bg-slate-100 rounded-[32px] inline-flex justify-center items-center gap-2.5" style={{
                    backgroundColor: '#121A26',
                    height: scaleFont(56),
                }}>
                    <Text className="text-white text-base font-bold font-['Roboto'] " style={{
                        fontSize: scaleFont(16)
                    }}>
                        {connectStatus == 'error' ? 'Try Again' : 'Start Using'}
                    </Text>
                </TouchableOpacity>
            </View>
            <Drawer
                isOpen={showDrawer}
                size="none"
                anchor="bottom"
                isKeyboardDismissable={true}
                onClose={() => {
                    setShowDrawer(false);
                }}
            >
                <DrawerBackdrop className=""/>
                <DrawerContent className="rounded-t-lg pt-0 pb-5 " style={{
                    borderTopLeftRadius: 24,
                    borderTopRightRadius: 24,
                }}>
                    <DrawerBody className="px-3  bg-white pt-0">
                        <View className="items-center justify-center">
                            <Box data-layer="Divider" className="Divider w-10 h-1.5 bg-gray-200 rounded-full "></Box>

                            <Text
                                className="text-center justify-center text-gray-900  font-bold font-['Roboto'] mt-5" style={{
                                    fontSize: scaleFont(16)
                            }}>
                                Add Device
                            </Text>
                            <Text
                                className="text-center justify-start text-gray-900 text-sm font-normal font-['Roboto'] mt-7" style={{
                                    fontSize: scaleFont(14),
                                marginTop: scaleFont(28)

                            }}>If
                                you exit, the device will fail to be added.
                            </Text>

                            <View className="flex w-full flex-row items-center justify-between gap-2 mt-10" style={{
                                marginTop: scaleFont(38)
                            }}>
                                <TouchableOpacity
                                    onPress={() => setShowDrawer(false)}
                                    className=" bg-slate-100 rounded-[48px]  items-center justify-center" style={{
                                    width: scaleFont(36, 4),
                                    height: scaleFont(11, 4)
                                }}>
                                    <Text
                                        className="justify-center text-gray-900  font-bold font-['Roboto'] " style={{
                                            fontSize: scaleFont(16)
                                    }}>
                                        Reset
                                    </Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    onPress={() => handleExit()}
                                    className=" bg-slate-100 rounded-[48px]  items-center justify-center"
                                                  style={{
                                                      width: scaleFont(36, 4),
                                                      height: scaleFont(11, 4)
                                                  }}>
                                    <Text
                                        className="text-center justify-center text-red-500  font-bold font-['Roboto'] " style={{
                                        fontSize: scaleFont(16)
                                    }}>Exit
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

export default VerifyCode;
