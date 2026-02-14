import { Text } from '@/components/ui/text';
import { Box } from "@/components/ui/box";
import { Image } from "@/components/ui/image";
import React, { useState, useCallback, useMemo } from "react";
import { Button, ButtonText } from '@/components/ui/button';
import { Input, InputField, InputIcon, InputSlot } from '@/components/ui/input';
import { EyeIcon, EyeOffIcon } from '@/components/ui/icon';
import { FormControl, FormControlError, FormControlErrorIcon, FormControlErrorText } from '@/components/ui/form-control';
import { AlertTriangle, Bell } from 'lucide-react-native';
import { useToast, Toast, ToastTitle } from '@/components/ui/toast';
import { Alert, ScrollView, TouchableOpacity, View } from "react-native";
import { router } from "expo-router";
import { Svg, Path, SvgXml } from 'react-native-svg';
import BackIcon from "@/assets/icons/BackIcon";
import { scaleFont } from "@/styles/common";
import CustomNavBar from "@/components/common/NavBar";
import { debounce, throttle } from '@/utils/debounceThrottle';

export default function ForgetPasswordView() {
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [emailError, setEmailError] = useState(''); // 邮箱错误信息
    const [passwordError, setPasswordError] = useState(''); // 密码错误信息


    const toast = useToast();

    const showError = (message: string) => {
        toast.show({
            placement: 'top',
            render: ({ id }) => (
                <Toast nativeID={id} variant="accent" action="error">
                    <ToastTitle>{message || '请求失败'}</ToastTitle>
                </Toast>
            )
        });
    };

    const handleState = () => {
        setShowPassword((showState) => {
            return !showState;
        });
    };

    const validateEmail = (email: string) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    };

    // 校验表单字段
    const validateForm = () => {
        let isValid = true;

        // 校验邮箱
        if (!email) {
            setEmailError('Email is required');
            isValid = false;
        } else if (!validateEmail(email)) {
            setEmailError('Please enter a valid email address');
            isValid = false;
        } else {
            setEmailError('');
        }


        return isValid;
    };

    const handleLogin = useCallback(async () => {

        // 清除之前的错误信息
        setEmailError('');
        // setPasswordError('');

        // 校验表单
        if (!validateForm()) {
            return;
        }

        try {

            setLoading(true);
            router.push('/auth/forgetCode');

        } catch (error) {
            console.error('Login error:', error);
            showError('Failed to connect to server')
        } finally {
            setTimeout(() => {
                setLoading(false);
            }, 500)
        }
    }, [showError]);

    // 防抖处理忘记密码按钮点击
    const debouncedHandleLogin = useMemo(
        () => debounce(handleLogin, 300),
        [handleLogin]
    );

    // 节流处理邮箱验证
    const throttledValidateEmail = useMemo(
        () => throttle((email: string) => {
            if (email && !validateEmail(email)) {
                setEmailError('Please enter a valid email address');
            } else {
                setEmailError('');
            }
        }, 500),
        []
    );

    return (
        <View className="w-full h-full bg-white">
            <CustomNavBar
                centerConfig={{
                    type: 'title',
                    title: '',
                }}
                backgroundColor="#fff"
                titleStyle={{ color: '#000' }}

                leftConfig={{
                    show: true
                }}
                showBorder={false}
                borderColor="#374151"
            />
            <ScrollView className=" h-full w-full pl-6 pr-6">
                <Box className="mt-10">
                    <Text
                        className="font-bold font-['Roboto'] text-center leading-snug"
                        style={{
                            fontSize: scaleFont(24),
                        }}>Forgot Password
                    </Text>
                    <Text
                        className=" justify-start  font-normal font-['Roboto'] text-center mt-2"
                        style={{
                            fontSize: scaleFont(14),
                            marginTop: scaleFont(16),
                        }}>
                        Enter your email address to reset your password
                    </Text>

                    <Box className="mt-10">
                        <FormControl isInvalid={!!emailError}>
                            <Box>
                                <Text className="text-gray-900  font-bold font-['Roboto'] " style={{
                                    fontSize: scaleFont(14),
                                }}>
                                    Email
                                </Text>
                            </Box>
                            <Box className='' style={{
                                marginTop: scaleFont(8),
                            }}>
                                <Input
                                    className="rounded-2xl h-14"
                                    variant="outline"
                                    size="md"
                                    isDisabled={false}
                                    isInvalid={!!emailError}
                                    isReadOnly={false}
                                    style={{
                                        height: scaleFont(56),
                                        borderRadius: scaleFont(16),
                                        borderColor: '#E2E8F0'
                                    }}
                                >
                                    <InputSlot className="pl-3">
                                        <View className="w-5 h-5" style={{
                                            width: scaleFont(20),
                                            height: scaleFont(20)
                                        }}>
                                            <SvgXml xml='<svg xmlns="http://www.w3.org/2000/svg" width="22" height="20" viewBox="0 0 22 20" fill="none">
                                                                                        <path d="M16.9033 6.85156L12.46 10.4646C11.6205 11.1306 10.4394 11.1306 9.59992 10.4646L5.11914 6.85156" stroke="#121A26" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                                                        <path fill-rule="evenodd" clip-rule="evenodd" d="M15.9089 19C18.9502 19.0084 21 16.5095 21 13.4384V6.57001C21 3.49883 18.9502 1 15.9089 1H6.09114C3.04979 1 1 3.49883 1 6.57001V13.4384C1 16.5095 3.04979 19.0084 6.09114 19H15.9089Z" stroke="#121A26" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                                                        </svg>' width="100%" height="100%" />
                                        </View>
                                    </InputSlot>
                                    <InputField
                                        placeholder="Enter your email address"
                                        value={email}
                                        onChangeText={(value) => {
                                            setEmail(value);
                                            // 清除错误信息当用户开始输入时
                                            if (emailError) setEmailError('');
                                            // 节流验证邮箱格式
                                            throttledValidateEmail(value);
                                        }}
                                        keyboardType="email-address"
                                        autoCapitalize="none"
                                    />
                                </Input>
                            </Box>
                            {emailError ? (
                                <FormControlError>
                                    <FormControlErrorIcon as={AlertTriangle} />
                                    <FormControlErrorText>{emailError}</FormControlErrorText>
                                </FormControlError>
                            ) : null}
                        </FormControl>
                    </Box>

                    <TouchableOpacity
                        onPress={debouncedHandleLogin}
                        className=" h-14 p-2 bg-gray-900 rounded-[32px] inline-flex justify-center items-center gap-2.5 mt-6"
                        style={{
                            marginTop: scaleFont(21),
                            height: scaleFont(56),
                        }}>
                        <Text
                            className="text-center  text-white  font-bold font-['Roboto'] " style={{
                                fontSize: scaleFont(16),
                            }}>
                            {loading ? 'Next...' : 'Next'}
                        </Text>
                    </TouchableOpacity>
                </Box>

            </ScrollView>
        </View>
    );
}
