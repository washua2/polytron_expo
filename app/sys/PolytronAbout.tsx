import React, { useState } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    ScrollView,
    StyleSheet,
} from "react-native";
import { Image } from "@/components/ui/image";
import { router } from "expo-router";
import { Input, InputField, InputSlot } from "@/components/ui/input";
import ArrowRight from "@/assets/icons/ArrowRight";
import SearchIcon from "@/assets/icons/SearchIcon";
import { SvgXml } from "react-native-svg";
import { Box } from "@/components/ui/box";
import { scaleFont } from "@/styles/common";
import {
    Drawer,
    DrawerBackdrop,
    DrawerBody,
    DrawerContent,
    DrawerFooter,
} from "@/components/ui/drawer";
import { back } from "@/utils";
import CheckIcon from "@/assets/images/tab1/CheckIcon";
import TriangleIcon from "@/assets/images/common/TriangleIcon";
import DoorIcon from "@/assets/images/common/DoorIcon";
import LogoIcon from "@/assets/icons/LogoIcon";
import CameraIcon from "@/assets/icons/CameraIcon";
import CustomNavBar from "@/components/common/NavBar";
import XSwitch from "@/components/common/XSwitch";



const SecuritySettings = () => {


    return (
        <View className="w-full h-[100vh] bg-[#fff] relative">
            <CustomNavBar
                centerConfig={{
                    type: 'title',
                    title: 'POLYTRON About',
                }}
                backgroundColor="#fff"
                titleStyle={{ color: '#000' }}

                leftConfig={{
                    show: true
                }}
                showBorder={false}
                borderColor="#374151"
            />
            <View className="w-full px-5 flex-col gap-5 justify-center items-center">
                <View style={{ width: scaleFont(72), height: scaleFont(72), marginTop: scaleFont(60), marginBottom: scaleFont(20) }}>
                    <LogoIcon />
                </View>
                <Text className="justify-center text-slate-500 font-normal font-['Roboto']  " style={{ fontSize: scaleFont(12) }}>V10.9.201-build10.9.201.1475</Text>

            </View>
            <View className="w-full flex-col gap-2 justify-center items-center absolute" style={{bottom: scaleFont(62) }}>
                <Text className="justify-center text-slate-500 font-normal font-['Roboto']  " style={{ fontSize: scaleFont(12) }}>ICP备案号:京ICP备10046444号-67A></Text>
                <Text className="justify-center text-slate-500 font-normal font-['Roboto']  " style={{ fontSize: scaleFont(12) }}>Copyright @2025 Mijia All Rights Reserved</Text>
            </View>
        </View>
    );
};

export default SecuritySettings;

const styles = StyleSheet.create({
    headerTitle: {
        fontSize: scaleFont(18),
        color: '#121A26'
    },
    box: {
        width: scaleFont(335),
        height: scaleFont(135),
        padding: scaleFont(16),
        borderRadius: scaleFont(20),
    },
    boxLeftTxt: {
        fontSize: scaleFont(14),
        color: '#121A26'
    },
});
