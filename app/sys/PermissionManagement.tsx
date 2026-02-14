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
import CustomNavBar from "@/components/common/NavBar";

const SecuritySettings = () => {
    const permissionList = [
        {
            title: "Access location",
            description: "Used for scanning nearby Wi-Fi lists, searching nearby Bluetooth devices, automatizing geo-fencing in smart scenes, and so on.",
            status: "Enable"
        },
        {
            title: "Access camera",
            description: "Used for scanning the QR code to install devices, sign in to accounts, and so on.",
            status: "Allowed"
        },
        {
            title: "Audio recording",
            description: "Used for sound pick-up in voice commands, voice calls, and other functions if the user pairs cameras, video doorbells, Mi AI speakers, or ot...",
            status: "Allowed"
        },
        {
            title: "Access album",
            description: "Used for reading and writing photos and files on your device in the scan, user feedback, and other functions.",
            status: "Allowed"
        },
        {
            title: "Access advertisement identifier",
            description: "Used for quickly discovering the suitable products while exploring in Store.",
            status: "Allowed"
        }
    ];

    return (
        <View className="w-full h-full bg-white">
            <CustomNavBar
                centerConfig={{
                    type: 'title',
                    title: 'Permission Management',
                }}
                backgroundColor="#fff"
                titleStyle={{ color: '#000' }}

                leftConfig={{
                    show: true
                }}
                showBorder={false}
                borderColor="#374151"
            />
            <ScrollView>
                <View className="w-full px-5 flex-col gap-3">
                    {
                        permissionList.map((permission, index) => (
                            <View className="bg-gray-50   flex-row justify-between items-center" style={[styles.box]} key={index}>
                                <View>
                                    <Text className="justify-center text-base font-bold font-['Roboto']   mb-1" style={{ fontSize: scaleFont(16) }}>{permission.title}</Text>
                                    <Text className="justify-center text-slate-500 font-normal font-['Roboto']" style={{ width: scaleFont(203), height: scaleFont(72), fontSize: scaleFont(12), lineHeight: scaleFont(18) }}>{permission.description}</Text>
                                </View>
                                <TouchableOpacity className="flex-row items-center justify-center">
                                    <Text className={`text-right justify-center font-normal font-['Roboto'] mr-2`} style={{
                                        fontSize: scaleFont(12) ,
                                        color: permission.status === 'Enable'? '#FFC214':'#64748B'

                                    }}>{permission.status}</Text>
                                    <Text className="w-4 h-4" >
                                        <ArrowRight />
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        ))
                    }

                </View>
            </ScrollView>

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
