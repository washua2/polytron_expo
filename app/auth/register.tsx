import {Text} from '@/components/ui/text';
import {Box} from "@/components/ui/box";
import React, {useState, useCallback, useMemo} from "react";
import {Input, InputField, InputIcon, InputSlot} from '@/components/ui/input';

import {EyeIcon, EyeOffIcon} from '@/components/ui/icon';
import {FormControl, FormControlError, FormControlErrorIcon, FormControlErrorText} from '@/components/ui/form-control';
import {AlertTriangle, Bell} from 'lucide-react-native';
import {Toast, ToastTitle, useToast} from "@/components/ui/toast";
import {router} from "expo-router";
import {ScrollView, StyleSheet, TouchableOpacity, View} from 'react-native'
import {Path, Svg, SvgXml} from "react-native-svg";
import {CommonStyles, scaleFont} from '@/styles/common'
import {FormLabel} from "@/components/auth/FormLabel";
import CustomNavBar from "@/components/common/NavBar";
import GoogleSvg from "@/assets/svg/common/Google.svg";
import AppleSvg from "@/assets/svg/common/Apple.svg";
import {debounce, throttle} from '@/utils/debounceThrottle';

export default function LoginView() {
    const [showPassword, setShowPassword] = useState(false);
    const [name, setName] = useState(''); // 姓名字段
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [googleLoading, setGoogleLoading] = useState(false);
    const [appleLoading, setAppleLoading] = useState(false);
    const [nameError, setNameError] = useState(''); // 姓名错误信息
    const [emailError, setEmailError] = useState(''); // 邮箱错误信息
    const [passwordError, setPasswordError] = useState(''); // 密码错误信息
    const [selectDeal, setSelectDeal] = useState(false); //

    const toast = useToast();
    const showError = (message: string, type: string = 'error') => {
        toast.show({
            placement: 'top',
            render: ({id}) => (
                <Toast nativeID={id} variant="accent" action={type}>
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

        // 校验姓名
        if (!name) {
            setNameError('Name is required');
            isValid = false;
        } else if (name.length < 2) {
            setNameError('Name must be at least 2 characters');
            isValid = false;
        } else {
            setNameError('');
        }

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

        return isValid;
    };

    const showSuccess = (message: string) => {
        showError(message, 'success');
    };

    const handleGoogleSignIn = () => {
        if (googleLoading || appleLoading || loading) return;
        setGoogleLoading(true);
        // 本地模拟：成功或失败随机
        const willSucceed = true; // 可切换为随机: Math.random() > 0.1
        setTimeout(() => {
            if (willSucceed) {
                showSuccess('Google sign in success');
                router.replace('/auth/created');
            } else {
                showError('Google sign in failed');
            }
            setGoogleLoading(false);
        }, 600);
    };

    const handleAppleSignIn = () => {
        if (appleLoading || googleLoading || loading) return;
        setAppleLoading(true);
        // 本地模拟：成功
        const willSucceed = true; // 可切换为随机: Math.random() > 0.1
        setTimeout(() => {
            if (willSucceed) {
                showSuccess('Apple sign in success');
                router.replace('/auth/created');
            } else {
                showError('Apple sign in failed');
            }
            setAppleLoading(false);
        }, 600);
    };

    const handleLogin = useCallback(async () => {
        // 清除之前的错误信息
        setNameError('');
        setEmailError('');
        setPasswordError('');

        // 先做本地校验
        if (!validateForm()) {
            return;
        }
        if (!selectDeal) {
            showError('Please select the deal');
            return;
        }

        try {
            setLoading(true);
            // 暂不发起真实请求，仅保留交互
            setTimeout(() => {
                router.push('/auth/verifyCode');
            }, 200);
        } catch (error) {
            console.error('Registration error:', error);
            showError('Failed to connect to server');
        } finally {
            setTimeout(() => {
                setLoading(false);
            }, 500);
        }
    }, [selectDeal, showError]);

    // 防抖处理注册按钮点击
    const debouncedHandleLogin = useMemo(
        () => debounce(handleLogin, 300),
        [handleLogin]
    );

    // 节流处理输入验证
    const throttledValidateName = useMemo(
        () => throttle((name: string) => {
            if (name && name.length < 2) {
                setNameError('Name must be at least 2 characters');
            } else {
                setNameError('');
            }
        }, 500),
        []
    );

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

    return (
        <>
            <CustomNavBar
                centerConfig={{
                    type: 'title',
                    title: 'Sign Up',
                }}
                backgroundColor="#fff"
                titleStyle={{ color: '#000' }}

                leftConfig={ {
                    show: true
                }}
                showBorder={false}
                borderColor="#374151"
            />
            <ScrollView className=" w-full bg-white pl-6 pr-6" showsVerticalScrollIndicator={false}
                        showsHorizontalScrollIndicator={false}>
                <View className=" relative ">

                    <Box className=" " style={CommonStyles.mt3}>

                        <FormControl isInvalid={!!nameError}>
                            <FormLabel txt="Full Name"></FormLabel>
                            <Box className='mt-2'>
                                <Input
                                    className="rounded-2xl h-14"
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
                                    <InputSlot className="pl-3">
                                        <View style={{
                                            width: scaleFont(22),
                                            height: scaleFont(22),
                                        }}>
                                            <Svg width="100%" height="100%" viewBox="0 0 20 20" fill="none"
                                                 className="w-6 h-6">
                                                  <Path d="M7.00065 8.08333C9.0257 8.08333 10.6673 6.44171 10.6673 4.41667C10.6673 2.39162 9.0257 0.75 7.00065 0.75C4.97561 0.75 3.33398 2.39162 3.33398 4.41667C3.33398 6.44171 4.97561 8.08333 7.00065 8.08333Z" stroke="#121A26" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>

                                                  <Path d="M1.5 17.25V15.4167C1.5 14.4442 1.88631 13.5116 2.57394 12.8239C3.26158 12.1363 4.19421 11.75 5.16667 11.75H8.83333C9.80579 11.75 10.7384 12.1363 11.4261 12.8239C12.1137 13.5116 12.5 14.4442 12.5 15.4167V17.25" stroke="#121A26" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>

                                            </Svg>
                                        </View>
                                    </InputSlot>
                                    <InputField
                                        placeholder="Enter your name"
                                        placeholderClassName="text-slate-400"
                                        value={name}
                                        style={styles.formLabel}
                                        onChangeText={(value) => {
                                            setName(value);
                                            // 清除错误信息当用户开始输入时
                                            if (nameError) setNameError('');
                                            // 节流验证姓名长度
                                            throttledValidateName(value);
                                        }}
                                        autoCapitalize="words"
                                    />
                                </Input>
                            </Box>
                            {nameError ? (
                                <FormControlError>
                                    <FormControlErrorIcon as={AlertTriangle}/>
                                    <FormControlErrorText>{nameError}</FormControlErrorText>
                                </FormControlError>
                            ) : null}
                        </FormControl>

                        <FormControl isInvalid={!!emailError}>
                            <Box className="mt-5" style={{
                                marginTop: scaleFont(20)
                            }}>
                                <FormLabel txt="Email"></FormLabel>
                            </Box>
                            <Box className='mt-2'>
                                <Input
                                    className="rounded-2xl h-14"
                                    variant="outline"
                                    size="md"
                                    isDisabled={false}
                                    isInvalid={!!emailError}
                                    style={{
                                        height: scaleFont(56),
                                        borderRadius: scaleFont(16),
                                        borderColor: '#E2E8F0'
                                    }}
                                    isReadOnly={false}
                                >
                                    <InputSlot className="pl-3">
                                        <View className="w-5 h-5" style={{
                                            width: scaleFont(20),
                                            height: scaleFont(20)
                                        }}>
                                            <SvgXml xml='<svg xmlns="http://www.w3.org/2000/svg" width="22" height="20" viewBox="0 0 22 20" fill="none">
  <path d="M16.9033 6.85156L12.46 10.4646C11.6205 11.1306 10.4394 11.1306 9.59992 10.4646L5.11914 6.85156" stroke="#121A26" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path fill-rule="evenodd" clip-rule="evenodd" d="M15.9089 19C18.9502 19.0084 21 16.5095 21 13.4384V6.57001C21 3.49883 18.9502 1 15.9089 1H6.09114C3.04979 1 1 3.49883 1 6.57001V13.4384C1 16.5095 3.04979 19.0084 6.09114 19H15.9089Z" stroke="#121A26" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>' width="100%" height="100%"/>
                                        </View>
                                    </InputSlot>
                                    <InputField
                                        placeholder="Enter your email address"
                                        placeholderClassName="text-slate-400"
                                        style={styles.formLabel}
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
                                    <FormControlErrorIcon as={AlertTriangle}/>
                                    <FormControlErrorText>{emailError}</FormControlErrorText>
                                </FormControlError>
                            ) : null}
                        </FormControl>

                        <FormControl isInvalid={!!passwordError}>
                            <Box className="mt-5" style={{
                                marginTop: scaleFont(20)
                            }}>
                                <FormLabel txt="Password"></FormLabel>
                            </Box>

                            <Box className='mt-2'>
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
                                            width: scaleFont(24),
                                            height: scaleFont(24)
                                        }}>
                                            <Svg width="24" height="24" viewBox="0 0 22 20" fill="none">
                                                  <Path d="M13 9H3C1.89543 9 1 9.89543 1 11V17C1 18.1046 1.89543 19 3 19H13C14.1046 19 15 18.1046 15 17V11C15 9.89543 14.1046 9 13 9Z" stroke="#121A26" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>

                                                  <Path d="M8 15C8.55228 15 9 14.5523 9 14C9 13.4477 8.55228 13 8 13C7.44772 13 7 13.4477 7 14C7 14.5523 7.44772 15 8 15Z" stroke="#121A26" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>

                                                  <Path d="M4 9V5C4 3.93913 4.42143 2.92172 5.17157 2.17157C5.92172 1.42143 6.93913 1 8 1C9.06087 1 10.0783 1.42143 10.8284 2.17157C11.5786 2.92172 12 3.93913 12 5V9" stroke="#121A26" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>

                                            </Svg>
                                        </View>
                                    </InputSlot>
                                    <InputField
                                        className="font-normal font-['Roboto']"
                                        placeholderClassName="text-slate-400"
                                        placeholder="Enter your Password"
                                        value={password}
                                        style={styles.formLabel}
                                        onChangeText={(value) => {
                                            setPassword(value);
                                            // 清除错误信息当用户开始输入时
                                            if (passwordError) setPasswordError('');
                                            // 节流验证密码长度
                                            throttledValidatePassword(value);
                                        }}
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

                        <View data-layer="text" className="flex  flex-row items-center w-100vw justify-start mt-4" style={{
                            marginTop: scaleFont(14)
                        }}>
                            <TouchableOpacity onPress={() => setSelectDeal(!selectDeal)} className="mr-2">

                                <View className="w-5 h-5">
                                    {!selectDeal ? <SvgXml xml='<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect x="0.5" y="0.5" width="17" height="17" rx="8.5" stroke="#E2E8F0"/>
                            </svg>' width="100%" height="100%"/> : <SvgXml xml='<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="18" height="18" rx="9" fill="#0066FF"/>
<path d="M5.5 9L8 11.5L13 6.5" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
' width="100%" height="100%"/>}
                                </View>
                            </TouchableOpacity>
                            <Text
                                className="text-slate-500  font-normal font-['Roboto'] " style={styles.formLabel}>
                                I Agree with</Text>
                            <Text
                                className="text-zinc-500  font-normal font-['Roboto'] " style={styles.formLabel}> </Text>
                            <Text
                                className="text-blue-600  font-bold font-['Roboto'] "
                                style={styles.formLabel}>Terms</Text><
                            Text
                            className="text-zinc-400  font-bold font-['Roboto'] " style={styles.formLabel}> </Text>
                            <Text
                                className="text-slate-500  font-normal font-['Roboto'] " style={styles.formLabel}>and</Text>
                            <Text
                                className="text-zinc-400  font-normal font-['Roboto'] " style={styles.formLabel}> </Text>
                            <Text
                                className="text-blue-600  font-bold font-['Roboto'] " style={styles.formLabel}>Privacy
                                Polish</Text>
                        </View>
                    </Box>

                    <TouchableOpacity

                        data-layer="Label"
                        className="Label w-80vw h-14  bg-gray-900 rounded-[36px] overflow-hidden mt-6 flex-row items-center justify-center gap-2"
                        onPress={debouncedHandleLogin}
                        disabled={loading}
                        style={{
                            marginTop: scaleFont(24),
                        }}
                    >
                        <Text data-layer="Sign Up"
                              className="text-white text-base font-bold font-['Roboto'] leading-normal"
                              style={CommonStyles.font16}>
                            {loading ? 'Signing Up...' : 'Sign Up'}
                        </Text>
                    </TouchableOpacity>

                    <View className="flex flex-row items-center justify-center gap-4 mt-5" style={{
                        marginTop: scaleFont(20)
                    }}>
                        <Box className="w-[33vw] h-[1px] bg-gray-200"></Box>
                        <Text className="mx-2 text-gray-400 text-sm font-normal font-['Roboto'] "
                              style={CommonStyles.font14}>
                            OR
                        </Text>
                        <Box className="w-[33vw] h-[1px] bg-gray-200"></Box>
                    </View>

                    <TouchableOpacity
                        className="w-80vw h-14 rounded-[33px] mt-6 bg-white border  flex-row items-center justify-center " style={{
                        gap: scaleFont(12),
                        borderColor: "#E2E8F0"
                    }} onPress={handleGoogleSignIn} disabled={googleLoading || appleLoading || loading}>
                        <GoogleSvg width={scaleFont(24)} height={scaleFont(24)}></GoogleSvg>
                        <Text data-layer="Continue with Google"
                              className="text-gray-900 text-base font-bold font-['Roboto'] leading-normal tracking-tight"
                              style={CommonStyles.font16}>
                            {googleLoading ? 'Signing in...' : 'Continue with Google'}
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        className="w-80vw h-14 rounded-[36px] mt-4 bg-white border flex-row items-center justify-center" style={{
                        gap: scaleFont(12),
                        borderColor: "#E2E8F0"
                    }} onPress={handleAppleSignIn} disabled={appleLoading || googleLoading || loading}>
                        <AppleSvg width={scaleFont(24)} height={scaleFont(24)}></AppleSvg>
                        <Text data-layer="Continue with Apple"
                              className="text-gray-900 text-base font-bold font-['Roboto'] leading-normal tracking-tight"
                              style={CommonStyles.font16}>
                            {appleLoading ? 'Signing in...' : 'Continue with Apple'}
                        </Text>
                    </TouchableOpacity>

                    <Box className="flex flex-row items-center justify-center text-center  m-9">
                        <Text className=" text-gray-900 font-normal font-['Roboto']" style={{
                            fontSize: scaleFont(14),
                        }}>
                            Already have an account?
                        </Text>

                        <TouchableOpacity onPress={() => router.replace('/auth/login')}>
                            <Text className=" text-blue-600 font-bold font-['Roboto'] ml-1" style={{
                                fontSize: scaleFont(14),
                            }}>
                                Sign In
                            </Text>
                        </TouchableOpacity>
                    </Box>
                </View>
            </ScrollView>
        </>
    );
}

const styles = StyleSheet.create({
    formLabel: {
        fontSize: scaleFont(14),
    },
    btnText: {
        fontSize: scaleFont(16),
    }
});
