import React, {useState} from 'react';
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

export default function PageView() {

    // 确认按钮点击
    const handleConfirm = () => {
        router.replace('/auth/login');
    };

    return (
        <>
            <View className='relative rounded-full' style={{
                width: scaleFont(90),
                height: scaleFont(90),
                backgroundColor: "rgba(0,0,0,0.3)",
            }}>
                <View className='absolute ' style={{
                    width: scaleFont(4),
                    height: scaleFont(4),
                    backgroundColor: "#fff",
                    borderRadius: "50%",
                    left: scaleFont(18),
                    top: scaleFont(44)
                }}>

                </View>
                <View className='absolute ' style={{
                    width: scaleFont(4),
                    height: scaleFont(4),
                    backgroundColor: "#fff",
                    borderRadius: "50%",
                    right: scaleFont(18),
                    top: scaleFont(44)
                }}>

                </View>
                <View className='absolute ' style={{
                    width: scaleFont(4),
                    height: scaleFont(4),
                    backgroundColor: "#fff",
                    borderRadius: "50%",
                    left: '50%',
                    top: scaleFont(18)
                }}>

                </View>
                <View className='absolute ' style={{
                    width: scaleFont(4),
                    height: scaleFont(4),
                    backgroundColor: "#fff",
                    borderRadius: "50%",
                    left: '50%',
                    bottom: scaleFont(18)
                }}>

                </View>
            </View>
        </>

    );
};


const styles = StyleSheet.create({
    headerTitle: {
        fontSize: scaleFont(18),
        color: '#121A26'
    },
});