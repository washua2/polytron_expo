import React, {useState, useCallback} from 'react';
import {Box} from "@/components/ui/box";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ScrollView, Platform,
} from 'react-native';
import {Image} from "@/components/ui/image";
import {router, useLocalSearchParams} from "expo-router";
import BackIcon from "@/assets/icons/BackIcon";
import RightArrow from "@/assets/images/settting/rightArrow";
import {scaleFont} from "@/styles/common";
import CustomNavBar from "@/components/common/NavBar";
import {debounce, throttle} from "@/utils/debounceThrottle";

const VerifyCode = () => {
    const params = useLocalSearchParams();

    // 防抖处理的路由跳转函数
    const debouncedNavigateToGeneral = useCallback(
        debounce(() => {
            router.push({
                pathname: "/camera/general", params: {
                    ...params
                }
            })
        }, 300),
        []
    );

    const debouncedNavigateToScheduleRecording = useCallback(
        debounce(() => {
            router.push('/camera/scheduleRecording');
        }, 300),
        []
    );

    const debouncedNavigateToAnalytics = useCallback(
        debounce(() => {
            router.push({
                pathname: "/camera/analytics", params: {
                    ...params
                }
            })
        }, 300),
        []
    );

    const debouncedNavigateToDeviceInformation = useCallback(
        debounce(() => {
            router.push('/camera/DeviceInformation');
        }, 300),
        []
    );

    // 删除设备按钮的防抖处理
    const debouncedDeleteDevice = useCallback(
        debounce(() => {
            // TODO: 实现删除设备的逻辑
            console.log('删除设备');
        }, 500),
        []
    );

    return (
        <>
            <CustomNavBar
                centerConfig={{
                    type: 'title',
                    title: 'Camera Settings',
                }}
                backgroundColor="#fff"
                titleStyle={{ color: '#000' }}
                leftConfig={ {
                    show: true
                }}
                showBorder={false}
                borderColor="#374151"
            />
            <ScrollView className="  w-full bg-white pl-6 pr-6 " showsVerticalScrollIndicator={false}
                        showsHorizontalScrollIndicator={false}>
                <Box className=" relative">
                    <View style={{
                        marginTop: scaleFont(16),
                    }}>
                        <TouchableOpacity
                            onPress={debouncedNavigateToGeneral}
                            className="w-full h-14 bg-gray-50 rounded-[20px] flex-row items-center justify-between "
                            style={styles.card}>
                            <Text
                                className="justify-center text-gray-900 font-bold font-['Roboto']  "
                                style={styles.cardFontSize}
                            >General
                            </Text>

                            <View style={styles.icon}>
                                <RightArrow/>
                            </View>
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={debouncedNavigateToScheduleRecording}
                            className="w-full h-14 bg-gray-50 rounded-[20px] flex-row items-center justify-between "
                            style={styles.card}>
                            <Text
                                className="justify-center text-gray-900 font-bold font-['Roboto']  "
                                style={styles.cardFontSize}
                            >Schedule Recording
                            </Text>

                            <View style={styles.icon}>
                                <RightArrow/>
                            </View>
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={debouncedNavigateToAnalytics}
                            className="w-full h-14 bg-gray-50 rounded-[20px] flex-row items-center justify-between "
                            style={styles.card}>
                            <Text
                                className="justify-center text-gray-900 font-bold font-['Roboto']  "
                                style={styles.cardFontSize}
                            >Analytics
                            </Text>

                            <View style={styles.icon}>
                                <RightArrow/>
                            </View>
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={debouncedNavigateToDeviceInformation}
                            className="w-full h-14 bg-gray-50 rounded-[20px] flex-row items-center justify-between "
                            style={styles.card}>
                            <Text
                                className="justify-center text-gray-900 font-bold font-['Roboto']  "
                                style={styles.cardFontSize}
                            >Device Information
                            </Text>

                            <View style={styles.icon}>
                                <RightArrow/>
                            </View>
                        </TouchableOpacity>
                    </View>
                </Box>

            </ScrollView>
            <View className="absolute bottom-5 w-full items-center justify-center" style={{marginBottom:scaleFont(24)}}>
                <TouchableOpacity
                    onPress={debouncedDeleteDevice}
                    className="w-80 h-14 p-2 bg-slate-100 rounded-[32px] inline-flex justify-center items-center gap-2.5" 
                    style={{padding:scaleFont(8),width:scaleFont(335),height:scaleFont(56)}}>
                    <Text
                        className="text-center justify-start text-red-500 text-base font-bold font-['Roboto'] " style={{fontSize: scaleFont(16)}}>Delete
                        Device
                    </Text>
                </TouchableOpacity>
            </View>
        </>

    );
};

export default VerifyCode;


const styles = StyleSheet.create({
    card: {
        marginBottom: scaleFont(12),
        backgroundColor: '#f9fafb',
        height: scaleFont(56),
        paddingLeft: scaleFont(16),
        paddingRight: scaleFont(16),
    },
    cardFontSize: {
        color:'#121A26',
        fontWeight:500,
        fontSize: scaleFont(16),
    },
    icon: {
        width: scaleFont(16),
        height: scaleFont(16),
    }
})