import {Text} from '@/components/ui/text';
import {Box} from "@/components/ui/box";
import React, {useState, useCallback, useMemo} from "react";
import {Input, InputField, InputIcon, InputSlot} from '@/components/ui/input';
import {EyeIcon, EyeOffIcon} from '@/components/ui/icon';
import {FormControl, FormControlError, FormControlErrorIcon, FormControlErrorText} from '@/components/ui/form-control';
import {AlertTriangle} from 'lucide-react-native';
import {useToast, Toast, ToastTitle} from '@/components/ui/toast';
import {router} from "expo-router";
import {FormLabel} from "@/components/auth/FormLabel";
import {ScrollView, TouchableOpacity, View, StyleSheet} from 'react-native'
import {Svg, Path, SvgXml} from 'react-native-svg';
import {CommonStyles, scaleFont} from "@/styles/common";
import CustomNavBar from "@/components/common/NavBar";
import {useAppContext} from '@/context/AppContext';
import GoogleSvg from "@/assets/svg/common/Google.svg";
import LockIcon from "@/assets/images/login/LockIcon.svg";
import Eye from "@/assets/images/login/Eye.svg";
import Eye1 from "@/assets/images/login/Eye1.svg";
import AppleSvg from "@/assets/svg/common/Apple.svg";
import {debounce, throttle} from '@/utils/debounceThrottle';

const styles = StyleSheet.create({
    formLabel: {
        fontSize: scaleFont(14),
    },
    btnText: {
        fontSize: scaleFont(16),
    }
});
export default function LoginView() {
    const {authActions, dispatch} = useAppContext();
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState('user@example.com');
    const [password, setPassword] = useState('password123');
    const [loading, setLoading] = useState(false);
    const [emailError, setEmailError] = useState(''); // 邮箱错误信息
    const [passwordError, setPasswordError] = useState(''); // 密码错误信息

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

    const handleLogin = useCallback(async () => {
        if (loading) return;
        // 清除之前的错误信息
        setEmailError('');
        setPasswordError('');

        // 先校验表单
        if (!validateForm()) {
            return;
        }

        try {
            setLoading(true);

            // 使用 AppContext 中的登录方法
            const result = await authActions.login(dispatch, {email, password});

            if (result.success) {
                // 登录成功，跳转到主页面
                router.navigate('/tabs/tab1');
            } else {
                // 登录失败，显示错误信息
                showError(result.error || '登录失败');
            }
        } catch (error) {
            console.error('Login error:', error);
            showError('Failed to connect to server');
        } finally {
            setLoading(false);
        }
    }, [loading, email, password, authActions, dispatch, showError]);

    // 防抖处理登录按钮点击
    const debouncedHandleLogin = useMemo(
        () => debounce(handleLogin, 300),
        [handleLogin]
    );

    // 节流处理输入验证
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
        <View className='w-full h-full bg-white relative'>
            <ScrollView className=" w-full pl-6 pr-6" showsVerticalScrollIndicator={false}
                        showsHorizontalScrollIndicator={false}>
                <CustomNavBar
                    centerConfig={{
                        type: 'title',
                        title: '',
                    }}
                    backgroundColor="#fff"
                    titleStyle={{color: '#000'}}
                    leftConfig={{
                        show: false
                    }}
                    showBorder={false}
                    borderColor="#374151"
                />
                <Box className="items-center">
                    <View style={CommonStyles.size12}>
                        <SvgXml xml='<svg width="49" height="48" viewBox="0 0 49 48" fill="none" >
                        <rect x="0.5" width="48" height="48" rx="12" fill="#121A26"/>
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M13.8265 12.3219C16.3534 10.3136 19.4594 9.28074 22.6237 9.39646L22.6226 9.3977C28.5866 9.62564 33.7445 13.8414 35.4322 19.8673C37.1199 25.8933 34.9594 32.3804 30.0668 35.9778C25.1741 39.5752 18.6447 39.4775 13.8511 35.7352C13.3468 35.3451 13.0349 34.7377 13.0011 34.0798C12.9673 33.422 13.2152 32.7827 13.6766 32.3376C14.4135 31.618 15.5354 31.5608 16.335 32.202C20.3928 35.4856 26.1632 34.9521 29.6152 30.9742C30.0029 30.5236 30.1683 29.908 30.0621 29.3104C29.9559 28.7127 29.5904 28.2017 29.0741 27.9291C28.3381 27.539 27.445 27.7175 26.8959 28.3643C25.1894 30.3342 22.5084 30.9976 20.147 30.0343C17.7856 29.071 16.2292 26.6791 16.2292 24.0132C16.2292 21.3472 17.7856 18.9553 20.147 17.992C22.5084 17.0287 25.1894 17.6921 26.8959 19.662L26.9861 19.7581C27.3467 20.1125 27.8264 20.3015 28.3195 20.2835C28.8126 20.2654 29.2787 20.0419 29.6152 19.662C30.278 18.8829 30.2569 17.6981 29.566 16.9461C26.1001 13.0193 20.358 12.5322 16.3397 15.8243C15.548 16.4715 14.4261 16.4148 13.6977 15.6899C13.2331 15.2566 12.9781 14.6266 13.0031 13.9737C13.028 13.3209 13.3304 12.7144 13.8265 12.3219ZM19.3966 25.8069C20.0061 26.928 21.1376 27.6217 22.3647 27.6265H22.3659C24.2629 27.6337 25.8062 26.0206 25.813 24.0237C25.8198 22.0267 24.2875 20.4021 22.3905 20.3949C21.1634 20.3901 20.027 21.0748 19.4094 22.1911C18.7919 23.3074 18.787 24.6857 19.3966 25.8069Z" fill="white"/>
                    </svg>' width="100%" height="100%"/>
                    </View>
                </Box>
                <Text
                    className="text-center Tittle justify-center text-gray-900 text-2xl font-bold font-['Roboto'] leading-9 tracking-tight mt-6"
                    style={{
                        fontWeight: 'bold',
                        fontSize: scaleFont(24),
                        marginTop: scaleFont(24)
                    }}>
                    Welcome Back! 👋
                </Text>

                <Text
                    className="self-stretch text-center justify-center text-slate-500 text-base font-normal font-['Roboto'] leading-normal tracking-wide mt-1"
                    style={{
                        fontSize: scaleFont(16),
                        marginTop: scaleFont(4)
                    }}>
                    Sign in to your account
                </Text>

                <Box className="mt-6" style={{
                    marginTop: scaleFont(24)
                }}>
                    <FormControl isInvalid={!!emailError}>
                        <FormLabel txt='Email'></FormLabel>
                        <Box className='mt-2'>
                            <Input
                                className="rounded-2xl h-14"
                                variant="outline"
                                size="md"
                                isDisabled={false}
                                isInvalid={!!emailError}
                                isReadOnly={false}
                                style={{
                                    height: scaleFont(56),
                                    borderColor: '#e2e8f0'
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
                                                </svg>' width="100%" height="100%"/>
                                    </View>
                                </InputSlot>
                                <InputField
                                    placeholder="Enter your email address" style={styles.formLabel}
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
                                    autoComplete="email"
                                    returnKeyType="next"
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

                    <FormControl className="mt-4" isInvalid={!!passwordError}>
                        <FormLabel txt='Password'></FormLabel>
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
                                    borderColor: '#e2e8f0'
                                }}
                            >
                                <InputSlot className="pl-3">
                                    <LockIcon width={scaleFont(24)} height={scaleFont(24)}></LockIcon>
                                </InputSlot>
                                <InputField
                                    className="text-sm font-normal font-['Roboto'] "
                                    placeholderClassName="text-gray-400"
                                    style={styles.formLabel}
                                    placeholder="Enter your Password"
                                    value={password}
                                    onChangeText={(value) => {
                                        setPassword(value);
                                        // 清除错误信息当用户开始输入时
                                        if (passwordError) setPasswordError('');
                                        // 节流验证密码长度
                                        throttledValidatePassword(value);
                                    }}
                                    secureTextEntry={!showPassword}
                                    autoCapitalize="none"
                                    autoComplete="password"
                                    returnKeyType="done"
                                    cursorColor="#0066FF"
                                    selectionColor="#0066FF"
                                    onSubmitEditing={debouncedHandleLogin}
                                />
                                <InputSlot className="pr-3" onPress={handleState}>
                                    {
                                        showPassword ?
                                            <Eye width={scaleFont(24)} height={scaleFont(24)}></Eye>
                                            : <Eye1 width={scaleFont(20)} height={scaleFont(20)}></Eye1>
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
                </Box>

                <TouchableOpacity className="" onPress={() => router.push('/auth/forgetPassword')}>
                    <Text
                        style={{
                            color: "#0066FF",
                            fontSize: scaleFont(14),
                            fontWeight: "600",
                            marginTop: scaleFont(14)
                        }}
                        className="ForgotPassword justify-start   font-bold font-['Roboto']  ">
                        Forgot Password?
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity
                    className=" w-80vw  bg-gray-900 rounded-[36px] overflow-hidden items-center justify-center"
                    onPress={debouncedHandleLogin}
                    disabled={loading}
                    style={{
                        height: scaleFont(56),
                        marginTop: scaleFont(24)
                    }}
                >
                    <Text
                        className="text-white font-bold font-['Roboto'] leading-normal"
                        style={styles.btnText}>
                        {loading ? 'Signing In...' : 'Sign In'}
                    </Text>
                </TouchableOpacity>

                <View className="flex flex-row items-center justify-center gap-4 mt-5" style={{
                    marginTop: scaleFont(20)
                }}>
                    <Box className="w-[33vw] h-[1px] bg-gray-200"></Box>
                    <Text className="mx-2 text-gray-400  font-normal font-['Roboto'] " style={{
                        fontSize: scaleFont(14)
                    }}>
                        OR
                    </Text>
                    <Box className="w-[33vw] h-[1px] bg-gray-200"></Box>
                </View>

                <TouchableOpacity
                    className="w-80vw h-14 rounded-[36px] mt-6 bg-white border  items-center justify-center flex-row "
                    style={{
                        gap: scaleFont(12),
                        height: scaleFont(56),
                        borderRadius: scaleFont(16),
                        borderColor: '#E2E8F0'
                    }}>
                    <GoogleSvg width={scaleFont(24)} height={scaleFont(24)}></GoogleSvg>
                    <Text
                        className="text-gray-900 text-base font-medium font-['Roboto'] leading-normal tracking-tight"
                        style={styles.btnText}>
                        Continue with Google
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity

                    className="w-80vw mt-4 bg-white border flex-row items-center justify-center  " style={{
                    gap: scaleFont(12),
                    height: scaleFont(58),
                    borderRadius: scaleFont(16),
                    borderColor: '#E2E8F0'
                }}>
                    <AppleSvg width={scaleFont(24)} height={scaleFont(24)}></AppleSvg>
                    <Text
                        className="text-gray-900 text-base font-medium font-['Roboto'] leading-normal tracking-tight"
                        style={styles.btnText}>
                        Continue with Apple
                    </Text>
                </TouchableOpacity>


                <View className="flex flex-row items-center justify-center text-center mt-8 mb-5">
                    <Text className=" text-gray-900 text-sm font-normal font-['Roboto']" style={{
                        fontSize: scaleFont(14),
                    }}>Don’t have an account?</Text>
                    <TouchableOpacity onPress={() => router.navigate('/auth/register')}>
                        <Text className=" font-bold font-['Roboto'] ml-1" style={{
                            color: '#0066FF',
                            fontSize: scaleFont(14),
                            fontWeight: '600',
                        }}>
                            Sign Up
                        </Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>

        </View>
    );
}
