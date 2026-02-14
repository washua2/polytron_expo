import {Text} from '@/components/ui/text';
import {Box} from "@/components/ui/box";
import {Image} from "@/components/ui/image";
import React, {useState, useCallback, useMemo} from "react";
import {Button, ButtonText} from '@/components/ui/button';
import {Input, InputField, InputIcon, InputSlot} from '@/components/ui/input';
import {EyeIcon, EyeOffIcon} from '@/components/ui/icon';
import {
    FormControl,
    FormControlError,
    FormControlErrorIcon,
    FormControlErrorText
} from '@/components/ui/form-control';
import {AlertTriangle, Bell} from 'lucide-react-native';
import {useToast, Toast, ToastTitle} from '@/components/ui/toast';
import {Alert, ScrollView, TouchableOpacity, View} from "react-native";
import {
    Drawer,
    DrawerBackdrop,
    DrawerContent,
    DrawerBody,
    DrawerFooter,
} from '@/components/ui/drawer';
import {router} from "expo-router";
import BackIcon from "@/assets/icons/BackIcon";
import LockIcon from "@/assets/icons/LockIcon";
import SuccessIcon from "@/assets/icons/SuccessIcon";
import {scaleFont} from "@/styles/common";
import CustomNavBar from "@/components/common/NavBar";
import {debounce, throttle} from '@/utils/debounceThrottle';

export default function SetNewPasswordView() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [confirmPasswordError, setConfirmPasswordError] = useState('');
    const [showDrawer, setShowDrawer] = useState(false);

    const toast = useToast();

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

    const handlePasswordVisibility = () => {
        setShowPassword((showState) => !showState);
    };

    const handleConfirmPasswordVisibility = () => {
        setShowConfirmPassword((showState) => !showState);
    };

    const validateEmail = (email: string) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    };

    // 校验表单字段
    const validateForm = () => {
        let isValid = true;

        // 校验邮箱
        // if (!email) {
        //     setEmailError('Email is required');
        //     isValid = false;
        // } if (!validateEmail(email)) {
        //     setEmailError('Please enter a valid email address');
        //     isValid = false;
        // } else {
        //     setEmailError('');
        // }

        // 校验密码
        if (!password) {
            setPasswordError('Password is required');
            isValid = false;
        } else if (password.length < 6) {
            setPasswordError('Password must be at least 6 characters');
            isValid = false;
        } else {
            setPasswordError('');
        }

        // 校验确认密码
        if (!confirmPassword) {
            setConfirmPasswordError('Please confirm your password');
            isValid = false;
        } else if (confirmPassword !== password) {
            setConfirmPasswordError('Passwords do not match');
            isValid = false;
        } else {
            setConfirmPasswordError('');
        }

        return isValid;
    };

    const handleSetPassword = useCallback(async () => {

        // 清除之前的错误信息
        setEmailError('');
        setPasswordError('');
        setConfirmPasswordError('');

        // 校验表单
        if (!validateForm()) {
            return;
        }

        try {
            setLoading(true);
            setShowDrawer(true);
            // 这里应该调用设置新密码的API
            // const response = await fetch('YOUR_SET_PASSWORD_ENDPOINT_HERE', {
            //     method: 'POST',
            //     headers: {
            //         'Content-Type': 'application/json',
            //     },
            //     body: JSON.stringify({
            //         email,
            //         password,
            //     }),
            // });
            //
            // const data = await response.json();
            // if (response.ok) {
            //     console.log('Password set successfully', data);
            //     // 可以在这里添加成功后的导航逻辑
            // } else {
            //     const errorMessage = data.message || 'Failed to set password';
            //     showError(errorMessage);
            // }
        } catch (error) {
            console.error('Set password error:', error);
            showError('Failed to connect to server');
        } finally {
            setTimeout(() => {
                setLoading(false);
            }, 500);
        }
    }, [showError]);

    // 防抖处理设置密码按钮点击
    const debouncedHandleSetPassword = useMemo(
        () => debounce(handleSetPassword, 300),
        [handleSetPassword]
    );

    // 节流处理密码验证
    const throttledValidatePassword = useMemo(
        () => throttle((password: string) => {
            if (password && password.length < 6) {
                setPasswordError('Password must be at least 6 characters');
            } else {
                setPasswordError('');
            }
        }, 500),
        []
    );

    // 节流处理确认密码验证
    const throttledValidateConfirmPassword = useMemo(
        () => throttle((confirmPassword: string, password: string) => {
            if (confirmPassword && confirmPassword !== password) {
                setConfirmPasswordError('Passwords do not match');
            } else {
                setConfirmPasswordError('');
            }
        }, 500),
        []
    );

    return (
        <Box className='h-full w-full bg-white '>
            <CustomNavBar
                centerConfig={{
                    type: 'title',
                    title: '',
                }}
                backgroundColor="#fff"
                titleStyle={{ color: '#000' }}

                leftConfig={ {
                    show: true
                }}
                showBorder={false}
                borderColor="#374151"
            />
            <ScrollView className=" h-full w-full pl-6 pr-6">
                <Box className={"mt-10"}>

                    <Text
                        className=" justify-start text-gray-900 text-2xl font-bold font-['Roboto'] text-center"
                        style={{
                            fontSize: scaleFont(24)
                        }}>
                        Enter New Password
                    </Text>
                    <Text
                        className="  justify-start text-slate-500  font-normal font-['Roboto'] text-center mt-2"
                        style={{
                            fontSize: scaleFont(14),
                            marginTop: scaleFont(8)
                        }}>
                        Enter your new password
                    </Text>

                    <Box className="mt-10">
                        {/* Password Field */}
                        <FormControl className="mt-4" isInvalid={!!passwordError}>
                            <Box>
                                <Text className="text-gray-900  font-bold font-['Roboto']  h-5" style={{
                                    fontSize: scaleFont(14)
                                }}>
                                    Password
                                </Text>
                            </Box>

                            <Box className='mt-2' style={{
                                marginTop: scaleFont(8)
                            }}>
                                <Input
                                    className="rounded-2xl h-14"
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
                                    <InputSlot className="pl-3">
                                        <View className="w-6 h-6" style={{
                                            width: scaleFont(20),
                                            height: scaleFont(20),
                                        }}>
                                            <LockIcon></LockIcon>
                                        </View>
                                    </InputSlot>
                                    <InputField
                                        className=" text-sm font-normal font-['Roboto']"
                                        placeholderClassName="text-slate-400"
                                        placeholder="Create a password"
                                        value={password}
                                        style={{
                                            fontSize: scaleFont(14)
                                        }}
                                        onChangeText={(value) => {
                                            setPassword(value);
                                            // 清除错误信息当用户开始输入时
                                            if (passwordError) setPasswordError('');
                                            // 节流验证密码长度
                                            throttledValidatePassword(value);
                                        }}
                                        secureTextEntry={!showPassword}
                                    />
                                    <InputSlot className="pr-3" onPress={handlePasswordVisibility}>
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

                        {/* Confirm Password Field */}
                        <FormControl className="mt-4" isInvalid={!!confirmPasswordError} style={{
                            marginTop: scaleFont(16)
                        }}>
                            <Text className="text-gray-900  font-bold font-['Roboto']  h-5" style={{
                                fontSize: scaleFont(14)
                            }}>
                                Confirm Password
                            </Text>

                            <Box className='mt-2' style={{
                                marginTop: scaleFont(8)
                            }}>
                                <Input
                                    className="rounded-2xl h-14"
                                    variant="outline"
                                    size="md"
                                    isDisabled={false}
                                    isInvalid={!!confirmPasswordError}
                                    isReadOnly={false}
                                    style={{
                                        height: scaleFont(56),
                                        borderRadius: scaleFont(16),
                                        borderColor: '#E2E8F0'
                                    }}
                                >
                                    <InputSlot className="pl-3">
                                        <View className="w-6 h-6" style={{
                                            width: scaleFont(20),
                                            height: scaleFont(20),
                                        }}>
                                            <LockIcon></LockIcon>
                                        </View>
                                    </InputSlot>
                                    <InputField
                                        className="font-normal font-['Roboto']"
                                        placeholderClassName="text-slate-400"
                                        placeholder="Confirm password"
                                        value={confirmPassword}
                                        style={{
                                            fontSize: scaleFont(14)
                                        }}
                                        onChangeText={(value) => {
                                            setConfirmPassword(value);
                                            // 清除错误信息当用户开始输入时
                                            if (confirmPasswordError) setConfirmPasswordError('');
                                            // 节流验证确认密码匹配
                                            throttledValidateConfirmPassword(value, password);
                                        }}
                                        secureTextEntry={!showConfirmPassword}
                                    />
                                    <InputSlot className="pr-3" onPress={handleConfirmPasswordVisibility}>
                                        {
                                            showConfirmPassword ?
                                                <InputIcon className="text-[#0066FF]" as={EyeIcon}/>
                                                : <InputIcon as={EyeOffIcon}/>
                                        }
                                    </InputSlot>
                                </Input>
                            </Box>
                            {confirmPasswordError ? (
                                <FormControlError>
                                    <FormControlErrorIcon as={AlertTriangle}/>
                                    <FormControlErrorText>{confirmPasswordError}</FormControlErrorText>
                                </FormControlError>
                            ) : null}
                        </FormControl>

                    </Box>

                    <TouchableOpacity
                        data-layer="Label"
                        className="Label w-80vw h-14 mt-6 bg-gray-900 rounded-[36px] overflow-hidden items-center justify-center"
                        onPress={debouncedHandleSetPassword}
                        disabled={loading}
                        style={{
                            height: scaleFont(56),
                            marginTop: scaleFont(24),
                        }}
                    >
                        <Text data-layer="Next"
                              className="text-white text-base font-bold font-['Roboto'] text-center">
                            {loading ? 'Saving...' : 'Save'}
                        </Text>
                    </TouchableOpacity>
                </Box>

                <Drawer
                    isOpen={showDrawer}
                    size="none"
                    anchor="bottom"
                    onClose={() => {
                        setShowDrawer(false);
                    }}
                >
                    <DrawerBackdrop className=""/>
                    <DrawerContent className="rounded-t-lg pt-0 py-0 " style={{
                        borderTopLeftRadius: 24,
                        borderTopRightRadius: 24,
                    }}>
                        <DrawerBody className="px-6 py-8 bg-white pt-0">
                            <View className="items-center justify-center">
                                <Box data-layer="Divider" className="Divider w-10 h-1.5 bg-gray-200 rounded-full " style={{
                                    width: scaleFont(40),
                                    height: scaleFont(1.5,4),
                                }}></Box>

                                <View className="w-[108px] h-[108px] mt-8" style={{
                                    width: scaleFont(108),
                                    height: scaleFont(108),
                                    marginTop: scaleFont(30)
                                }}>
                                    <SuccessIcon></SuccessIcon>

                                </View>

                                <Text data-layer="WelcomebackFabiana"
                                      className="Welcomebackfabiana w-80 text-center justify-start text-slate-900 text-xl font-bold font-['Roboto']  mt-4" style={{
                                    fontSize: scaleFont(20)
                                }}>
                                    Password Update
                                </Text>
                                <Text data-layer="WelcomebackFabiana"
                                      className="Welcomebackfabiana w-80 text-center justify-start text-slate-900 text-xl font-bold font-['Roboto'] leading-relaxed " style={{
                                    fontSize: scaleFont(20)
                                }}>
                                    Successfully
                                </Text>
                            </View>
                            <TouchableOpacity  className="rounded-[32px] bg-gray-900  items-center justify-center"
                                              style={{
                                                  height: scaleFont(56),
                                                  marginTop: scaleFont(50),
                                              }}
                                              onPress={() => {
                                                  router.replace('/auth/login');
                                              }}>
                                <Text className="text-white font-bold font-['Roboto']" style={{
                                    fontSize: scaleFont(16),
                                    lineHeight: scaleFont(16, 1.5),
                                }}>
                                    Back To Login
                                </Text>
                            </TouchableOpacity>
                        </DrawerBody>
                    </DrawerContent>
                </Drawer>

            </ScrollView>
        </Box>
    );
}
