import React, {useEffect, useRef, useState, useCallback, useMemo} from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ScrollView, Alert,
} from 'react-native';
import {Box} from '@/components/ui/box'
import {Image} from "@/components/ui/image";
import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {router} from "expo-router";
import {Toast, ToastTitle, useToast} from "@/components/ui/toast";
import BackIcon from "@/assets/icons/BackIcon";
import {scaleFont} from "@/styles/common";
import CustomNavBar from "@/components/common/NavBar";
import {Bell} from "lucide-react-native";
import {debounce, throttle} from '@/utils/debounceThrottle';

const ForgetCodeView = () => {
    const [code, setCode] = useState<string[]>(['', '', '', '']);
    const [isResending, setIsResending] = useState(false);
    const [isComplete, setIsComplete] = useState(false);
    const [currentFocusIndex, setCurrentFocusIndex] = useState(0);
    const toast = useToast();

    // 优化 ref 管理 - 使用数组直接存储 ref
    const inputRefs = useRef<(TextInput | null)[]>([]);

    // 初始化 refs 数组
    useEffect(() => {
        inputRefs.current = inputRefs.current.slice(0, 4);
        // 自动聚焦第一个输入框
        const timer = setTimeout(() => {
            inputRefs.current[0]?.focus();
        }, 100);

        return () => clearTimeout(timer);
    }, []);

    // 优化事件处理函数
    const showError = useCallback((message: string) => {
        toast.show({
            placement: 'top',
            render: ({id}) => (
                <Toast nativeID={id} variant="accent" action="error">
                    <ToastTitle>{message || '请求失败'}</ToastTitle>
                </Toast>
            )
        });
    }, [toast]);

    // 处理输入变化 - 修复聚焦问题
    const handleInputChange = useCallback((index: number, value: string) => {
        // 只允许数字输入
        if (!/^\d*$/.test(value)) return;

        const newCode = [...code];
        newCode[index] = value;
        setCode(newCode);

        // 检查是否完成输入
        const isComplete = newCode.every(digit => digit !== '');
        setIsComplete(isComplete);

        // 自动跳转到下一个输入框
        if (value && index < 3) {
            // 使用 setTimeout 确保状态更新后再聚焦
            setTimeout(() => {
                inputRefs.current[index + 1]?.focus();
            }, 0);
        }
    }, [code]);

    // 处理删除键 - 跳转到上一个输入框
    const handleKeyPress = useCallback((index: number, key: string) => {
        if (key === 'Backspace' && !code[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    }, [code]);

    // 发送新验证码
    const handleResendCode = useCallback(() => {
        setIsResending(true);
        // 模拟发送请求
        setTimeout(() => {
            setIsResending(false);
        }, 2000);
    }, []);

    // 确认按钮点击
    const handleConfirm = useCallback(() => {
        const fullCode = code.join('');
        if (fullCode.length === 4) {
            console.log('Verification code:', fullCode);
            // 这里可以调用 API 校验
            router.push('/auth/created');
        } else {
            showError("请输入验证码");
        }
    }, [code, showError]);

    // 防抖处理确认按钮点击
    const debouncedHandleConfirm = useMemo(
        () => debounce(handleConfirm, 300),
        [handleConfirm]
    );

    // 节流处理重新发送验证码
    const throttledHandleResendCode = useMemo(
        () => throttle(() => {
            setIsResending(true);
            // 模拟发送请求
            setTimeout(() => {
                setIsResending(false);
            }, 2000);
        }, 2000), // 2秒内只能发送一次
        []
    );

    // 清空所有输入
    const clearAllInputs = useCallback(() => {
        setCode(['', '', '', '']);
        setIsComplete(false);
        inputRefs.current[0]?.focus();
    }, []);

    // 优化样式常量
    const inputStyles = useMemo(() => ({
        width: scaleFont(56),
        height: scaleFont(56),
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: scaleFont(8),
        textAlign: 'center' as const,
        fontSize: scaleFont(24),
        fontWeight: '500' as const,
        backgroundColor: '#f9f9f9',
        overflow: 'hidden' as const,
    }), []);

    const containerStyles = useMemo(() => ({
        flexDirection: 'row' as const,
        justifyContent: 'center' as const,
        width: '100%' as const,
        marginTop: scaleFont(34),
        marginBottom: scaleFont(34),
        gap: scaleFont(24),
    }), []);

    return (
        <View className="relative w-full h-full">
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
            <ScrollView className=" h-full w-full bg-white pl-6 pr-6">
                <Box className="w-80vw pt-10">
                    {/* 标题 */}
                    <Text data-layer="Enter Verification Code"
                          className="EnterVerificationCode justify-start text-gray-900  font-bold font-['Roboto']   mt-10vh text-center"
                          style={{
                              fontSize: scaleFont(24)
                          }}>Enter Verification Code
                    </Text>
                    {/* 描述 */}
                    <Text
                        className="   justify-start text-slate-500  font-normal font-['Roboto'] text-center"
                        style={{
                            fontSize: scaleFont(14),
                            marginTop: scaleFont(8)
                        }}>
                        We have sent a verification code
                    </Text>
                    <Text
                        className="   justify-start text-slate-500  font-normal font-['Roboto']  text-center"
                        style={{
                            fontSize: scaleFont(14),
                        }}>
                        toYameee@gmail.com
                    </Text>
                </Box>

                <View style={containerStyles} >
                    {code.map((digit, index) => (
                        <TextInput
                            key={index}
                            id={`code-${index}`}
                            ref={(ref) => {
                                inputRefs.current[index] = ref;
                            }}
                            style={[
                                inputStyles,
                                {
                                    borderColor: index === currentFocusIndex ? '#0066FF' : '#ddd',
                                    backgroundColor: index === currentFocusIndex ? '#f0f8ff' : '#f9f9f9',
                                }
                            ]}
                            value={digit}
                            onChangeText={(value) => handleInputChange(index, value)}
                            onKeyPress={({nativeEvent}) => handleKeyPress(index, nativeEvent.key)}
                            keyboardType="numeric"
                            maxLength={1}
                            autoFocus={index === currentFocusIndex}
                            onFocus={() => setCurrentFocusIndex(index)}
                            cursorColor="#0066FF"
                            selectionColor="#0066FF"
                            selectTextOnFocus
                            returnKeyType={index === 3 ? 'done' : 'next'}
                            onSubmitEditing={() => {
                                if (index < 3) {
                                    inputRefs.current[index + 1]?.focus();
                                } else {
                                    handleConfirm();
                                }
                            }}
                        />
                    ))}
                </View>


                {/* 重新发送验证码 */}
                <View className="flex-row items-center justify-center mt-4">
                    <Text className="text-slate-500 text-sm font-normal font-['Roboto']" style={{
                        fontSize: scaleFont(14)
                    }}>
                        Didn't receive the code?{' '}
                    </Text>
                    <TouchableOpacity
                        onPress={throttledHandleResendCode}
                        disabled={isResending}
                    >
                        <Text className={`font-bold font-['Roboto'] ${
                            isResending ? 'text-gray-400' : 'text-blue-600'
                        }`} style={{
                            fontSize: scaleFont(14)
                        }}>
                            {isResending ? 'Sending...' : 'Resend Code'}
                        </Text>
                    </TouchableOpacity>
                </View>

                {/* 清空按钮 */}
                {/*{isComplete && (*/}
                {/*    <TouchableOpacity*/}
                {/*        onPress={clearAllInputs}*/}
                {/*        className="mt-2"*/}
                {/*    >*/}
                {/*        <Text className="text-center text-blue-600 text-sm font-normal font-['Roboto']" style={{*/}
                {/*            fontSize: scaleFont(14)*/}
                {/*        }}>*/}
                {/*            Clear All*/}
                {/*        </Text>*/}
                {/*    </TouchableOpacity>*/}
                {/*)}*/}


            </ScrollView>
            <View
                className="absolute bottom-8 left-0 w-full items-center justify-center">
                <TouchableOpacity
                    onPress={debouncedHandleConfirm}
                    disabled={!isComplete}
                    className={` w-[90%] p-2 rounded-[32px] inline-flex justify-center items-center gap-2.5 ${
                        isComplete ? 'bg-gray-900' : 'bg-gray-900'
                    }`}
                    style={{
                        height: scaleFont(56)
                    }}
                >
                    <Text
                        className={`text-center justify-start text-base font-bold font-['Roboto'] ${
                            isComplete ? 'text-white' : 'text-white'
                        }`}
                        style={{
                            fontSize: scaleFont(16)
                        }}
                    >
                        Confirm
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};
// 样式已优化为 useMemo 常量，不再需要 StyleSheet
export default ForgetCodeView;
