import React, {useState, useCallback} from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    Platform,
} from 'react-native';
import {Image} from "@/components/ui/image";
import {router} from "expo-router";
import BackIcon from "@/assets/icons/BackIcon";
import {scaleFont} from "@/styles/common";
import {back} from "@/utils";
import RightIcon from "@/assets/images/scene/RightIcon";
import CustomNavBar from "@/components/common/NavBar";
import { throttle } from "@/utils/debounceThrottle";

export default function PageView() {

    // 节流处理导航点击
    const throttledNavigation = useCallback(
        throttle((path: any) => {
            router.push(path);
        }, 500),
        []
    );

    // 确认按钮点击
    const handleConfirm = () => {
        router.replace('/auth/login');
    };

    return (
        <>
            <CustomNavBar
                centerConfig={{
                    type: 'title',
                    title: 'Voice Control',
                }}
                backgroundColor="#fff"
                titleStyle={{ color: '#000' }}

                leftConfig={ {
                    show: true
                }}
                showBorder={false}
                borderColor="#374151"
            />
            <ScrollView className="h-full w-full bg-white " showsVerticalScrollIndicator={false}
                        showsHorizontalScrollIndicator={false}>
                <View className="relative pb-5" style={{
                    paddingLeft: scaleFont(20),
                    paddingRight: scaleFont(20),
                    paddingTop: scaleFont(16),
                }}>


                    <TouchableOpacity onPress={() => throttledNavigation('/message/SystemNotification')}
                                      className="bg-white rounded-[20px]   "
                                      style={{
                                          backgroundColor: '#F9FAFB',
                                          marginBottom: scaleFont(12),
                                      }}>

                        <View
                            className=" w-full flex-row justify-between items-center" style={{
                            height: scaleFont(60),
                            paddingRight: scaleFont(16),
                            paddingLeft: scaleFont(16),
                        }}>
                            <View className=" " style={{}}>
                                <Text
                                    className="justify-center text-gray-900  font-bold font-['Roboto']  "
                                    style={{
                                        fontSize: scaleFont(16)
                                    }}>Scene Intercom
                                </Text>
                            </View>
                            <View
                                className="w-5 h-5"
                                style={{
                                    width: scaleFont(20),
                                    height: scaleFont(20)
                                }}
                            >
                                <RightIcon/>
                            </View>

                        </View>

                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => throttledNavigation('/message/SystemNotification')}
                                      className="bg-white rounded-[20px]  "
                                      style={{
                                          backgroundColor: '#F9FAFB',
                                          marginBottom: scaleFont(12),
                                      }}>

                        <View
                            className=" w-full flex-row justify-between items-center" style={{
                            height: scaleFont(60),
                            paddingRight: scaleFont(16),
                            paddingLeft: scaleFont(16),
                        }}>
                            <View className=" " style={{}}>
                                <Text
                                    className="justify-center text-gray-900  font-bold font-['Roboto']  "
                                    style={{
                                        fontSize: scaleFont(16)
                                    }}>Voice Management
                                </Text>
                                <Text numberOfLines={1} style={{
                                    fontSize: scaleFont(12),
                                    color: '#64748B',
                                    marginTop: scaleFont(4)
                                }}>
                                    Select devices or areas controllable by voice
                                </Text>
                            </View>
                            <View
                                className="w-5 h-5"
                                style={{
                                    width: scaleFont(20),
                                    height: scaleFont(20)
                                }}
                            >
                                <RightIcon/>
                            </View>

                        </View>

                    </TouchableOpacity>

                </View>
            </ScrollView>
        </>

    );
};


const styles = StyleSheet.create({
    headerTitle: {
        fontSize: scaleFont(18),
        color: '#121A26'
    },
});