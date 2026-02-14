import React, {useState, useCallback} from 'react';
import {Box} from "@/components/ui/box";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ScrollView, Platform, SafeAreaView,
} from 'react-native';
import {Image} from "@/components/ui/image";
import {Button} from "@/components/ui/button";
import {FormControl, FormControlError, FormControlErrorIcon, FormControlErrorText} from "@/components/ui/form-control";
import {Input, InputField, InputIcon, InputSlot} from "@/components/ui/input";
import {AlertTriangle} from "lucide-react-native";
import {EyeIcon, EyeOffIcon} from "@/components/ui/icon";
import {router} from "expo-router";
import CloseIcon from "@/assets/images/common/CloseIcon";
import {Drawer, DrawerBackdrop, DrawerBody, DrawerContent, DrawerFooter} from "@/components/ui/drawer";
import {scaleFont} from "@/styles/common";
import Constants from "expo-constants";
import { debounce } from '@/utils/debounceThrottle';
import {back} from "@/utils";

const selectWifiView = () => {
    const [code, setCode] = useState<string[]>(['', '', '', '']);
    const [isResending, setIsResending] = useState(false);
    const [name, setName] = useState(''); // 姓名字段
    const [nameError, setNameError] = useState(''); // 姓名错误信息
    const [emailError, setEmailError] = useState(''); // 邮箱错误信息
    const [passwordError, setPasswordError] = useState(''); // 密码错误信息
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showDrawer, setShowDrawer] = useState(true);

    // 输入框直接更新（去除防抖）
    const handleNameChange = (value: string) => {
        setName(value);
        if (nameError) setNameError('');
    };

    const handlePasswordChange = (value: string) => {
        setPassword(value);
        if (passwordError) setPasswordError('');
    };

    const txt = `To provide automatic functions, we need to determine the time of sunrise and sunset, whether you are home, and whether you have entered the geo-fencing.Therefore, the home location information you set and the precise location information set in the geo-fencing function will be collected. Please be assured that the above information will not be used for any other purposes. For 、further information, please go to Profile > Settings > Privacy policy management.`

    const handleState = () => {
        setShowPassword((showState) => {
            return !showState;
        });
    };

    // 防抖的确认按钮点击处理
    const debouncedHandleConfirm = useCallback(
        debounce(() => {
            setShowDrawer(false)
            router.push('/device/SelectPlatform')
        }, 300),
        []
    );

    // 确认按钮点击
    const handleConfirm = () => {
        debouncedHandleConfirm();
    };

    return (
        <>
            <SafeAreaView style={{
                paddingTop: Platform.OS === 'android' ? Constants.statusBarHeight : 0,
                backgroundColor: '#fff'
            }}>
            </SafeAreaView>
            <ScrollView className=" h-full w-full bg-white pl-6 pr-6">
                <View className="flex-1 relative ">
                    <TouchableOpacity className="w-100vw h-14 justify-center" onPress={() => router.back()}>
                        <View className="w-6 h-6">
                            <CloseIcon></CloseIcon>
                        </View>
                    </TouchableOpacity>


                    <Box className='mt-10 w-[100%] items-center justify-center'>
                        <Text data-layer="Select Wi-Fi"
                              className=" justify-start text-gray-900 text-2xl font-bold font-['Roboto']  " style={{
                            fontSize: scaleFont(24)
                        }}>Select
                            Wi-Fi
                        </Text>
                        <Text
                            className=" text-center justify-start text-slate-500 text-sm font-normal font-['Roboto']  "
                            style={{
                                width: scaleFont(307),
                                fontSize: scaleFont(14),
                                marginTop: scaleFont(8)
                            }}>This
                            device only supports 2.4GHz Wi-Fi name only supports alphanumeric characters
                        </Text>
                    </Box>
                    <View>
                        <FormControl isInvalid={!!nameError} className="mt-[70px]">
                            <Box>
                                <Input
                                    className="rounded-[36px] h-14"
                                    variant="outline"
                                    size="md"
                                    isDisabled={false}
                                    isInvalid={!!nameError}
                                    isReadOnly={false}
                                    style={{
                                        height: scaleFont(56),
                                        borderRadius: scaleFont(16),
                                        borderColor: '#E2E8F0'
                                    }}
                                >
                                    <InputField
                                        placeholder="Network name"
                                        placeholderClassName='text-slate-400'
                                        value={name}
                                        style={{
                                            fontSize: scaleFont(16),
                                        }}
                                    onChangeText={handleNameChange}
                                        autoCapitalize="words"
                                    />
                                    <InputSlot className="pr-3">
                                        <TouchableOpacity data-layer="Rectangle 346241456"
                                                          className="Rectangle346241456 w-16 h-7 bg-indigo-50 rounded-2xl items-center justify-center">
                                            <Text data-layer="Select"
                                                  className="Select justify-start text-blue-600 text-sm font-normal font-['Roboto'] leading-normal tracking-tight">Select
                                            </Text>
                                        </TouchableOpacity>
                                    </InputSlot>
                                </Input>
                            </Box>
                            {nameError ? (
                                <FormControlError>
                                    <FormControlErrorIcon as={AlertTriangle}/>
                                    <FormControlErrorText>{nameError}</FormControlErrorText>
                                </FormControlError>
                            ) : null}
                        </FormControl>

                        <FormControl className="mt-9" isInvalid={!!passwordError}>
                            <Box className='mt-2'>
                                <Input
                                    className="rounded-[36px] h-14"
                                    variant="outline"
                                    size="md"
                                    isDisabled={false}
                                    isInvalid={!!passwordError}
                                    isReadOnly={false}
                                    style={{
                                        height: scaleFont(56),
                                        borderRadius: scaleFont(16),
                                        borderColor: '#E2E8F0'
                                    }}
                                >
                                    <InputField
                                        className="text-slate-400 text-sm font-normal font-['Roboto'] leading-tight"
                                        placeholderClassName='text-slate-400'
                                        placeholder="Password"
                                        value={password}
                                        style={{
                                            fontSize: scaleFont(16),
                                        }}
                                        onChangeText={handlePasswordChange}
                                        secureTextEntry={!showPassword}
                                    />
                                    <InputSlot className="pr-3" onPress={handleState}>
                                        {
                                            showPassword ?
                                                <InputIcon className="text-[#0066FF]" as={EyeIcon}/>
                                                : <InputIcon as={EyeOffIcon}/>
                                        }
                                    </InputSlot>

                                </Input>
                            </Box>
                            {passwordError ? (
                                <FormControlError>
                                    <FormControlErrorIcon as={AlertTriangle}/>
                                    <FormControlErrorText>{passwordError}</FormControlErrorText>
                                </FormControlError>
                            ) : null}
                        </FormControl>
                    </View>

                    <Box className="mt-3 ">
                        <Text data-layer="text"
                              className="justify-start text-slate-500  font-normal font-['Roboto'] h-5"
                              style={{
                                  fontSize: scaleFont(13),
                                  // lineHeight: scaleFont(20)
                              }}>
                            Entering the incorrect Wi-Fi password is one of the most
                        </Text>
                        <Text data-layer="text"
                              className="justify-start text-slate-500  font-normal font-['Roboto'] h-5"
                              style={{
                                  fontSize: scaleFont(13),
                                  // lineHeight: scaleFont(20)
                              }}>
                            common reasons for failure, please double-check the
                        </Text>
                        <Text data-layer="text"
                              className="justify-start text-slate-500  font-normal font-['Roboto'] h-5"
                              style={{
                                  fontSize: scaleFont(13),
                                  // lineHeight: scaleFont(20)
                              }}>
                            Wi-Fipassword.
                        </Text>
                        <Text data-layer="text"
                              className="justify-start text-slate-500  font-normal font-['Roboto'] h-5"
                              style={{
                                  fontSize: scaleFont(13),
                                  // lineHeight: scaleFont(20)
                              }}>
                            Passwords must contain at least eight characters.
                        </Text>
                    </Box>


                </View>

            </ScrollView>

            <View className="absolute bottom-5 w-full items-center justify-center">
                <TouchableOpacity onPress={handleConfirm}
                    className="w-80 p-2 bg-slate-100 rounded-[32px] inline-flex justify-center items-center gap-2.5" style={{
                    backgroundColor: '#121A26',
                    height: scaleFont(56),
                }}>
                    <Text className="text-white text-base font-bold font-['Roboto'] " style={{
                        fontSize: scaleFont(16)
                    }}>
                        Next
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
                <DrawerContent className="rounded-t-lg pt-0 px-3" style={{
                    borderTopLeftRadius: 24,
                    borderTopRightRadius: 24,
                }}>
                    <DrawerBody className="px-0  bg-white pt-0">
                        <View className="items-center justify-center">
                            <Box data-layer="Divider" className="Divider w-10 h-1.5 bg-gray-200 rounded-full "></Box>

                            <View className="mt-5" style={{
                                marginTop: scaleFont(20)
                            }}>
                                <Text
                                    className="text-center justify-start text-gray-900 text-base  font-['Roboto'] font-bold"
                                    style={{
                                        lineHeight: 20,
                                        fontSize: scaleFont(16),
                                    }}>
                                    POLYTRON One App Will Collect The
                                </Text>
                                <Text
                                    className="text-center justify-start text-gray-900 text-base font-bold font-['Roboto'] "
                                    style={{
                                        fontSize: scaleFont(16),
                                    }}>
                                    Precise Geolocation Information.
                                </Text>
                            </View>
                            <Text
                                className="w-full text-center justify-start text-slate-500 text-sm font-normal font-['Roboto'] "
                                style={{
                                    fontSize: scaleFont(14),
                                    marginTop: scaleFont(16),
                                    lineHeight: scaleFont(20)
                                }}>{txt}
                            </Text>


                            <View className="flex w-full flex-row items-center justify-between gap-2 mt-8 px-6 "
                                  style={{
                                      marginTop: scaleFont(30)
                                  }}>
                                <TouchableOpacity
                                    onPress={() =>
                                        back()
                                }
                                    className="relative bg-slate-100 rounded-[48px]  items-center justify-center"
                                    style={{
                                        width: scaleFont(36, 4),
                                        height: scaleFont(11, 4)
                                    }}>
                                    <Text
                                        className="justify-center text-gray-900 text-base font-bold font-['Roboto'] "
                                        style={{
                                            fontSize: scaleFont(16)
                                        }}>Cancel
                                    </Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    onPress={() =>
                                        setShowDrawer(false)
                                }
                                    className=" relative bg-gray-900 rounded-[48px] items-center justify-center"
                                    style={{
                                        width: scaleFont(36, 4),
                                        height: scaleFont(11, 4)
                                    }}>
                                    <Text
                                        className="text-center justify-center text-base-primary-foreground text-white font-bold font-['Roboto'] "
                                        style={{
                                            fontSize: scaleFont(16)
                                        }}>Agree
                                    </Text>
                                </TouchableOpacity>
                            </View>

                        </View>

                    </DrawerBody>
                    <DrawerFooter>

                    </DrawerFooter>
                </DrawerContent>
            </Drawer>
        </>
    );
};

export default selectWifiView;
