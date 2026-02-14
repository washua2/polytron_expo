import {CameraView, CameraType, useCameraPermissions} from 'expo-camera';
import React, {useState} from 'react';
import {Platform, StyleSheet, Text, TouchableOpacity, View, Alert} from 'react-native';
import {router} from "expo-router";
import {Button} from "@/components/ui/button";
import {scaleFont} from "@/styles/common";
import ArrowRightIcon from "@/assets/images/scan/ArrowRightIcon";
import FlashIcon from "@/assets/images/scan/FlashIcon";
import AlbumIcon from "@/assets/images/scan/AlbumIcon";
import LeftArrowWhiteIcon from "@/assets/images/common/LeftArrowWhiteIcon";
import ScanIcon from "@/assets/images/scan/ScanIcon";
import Constants from "expo-constants";

export default function App() {
    const [facing, setFacing] = useState<CameraType>('back');
    const [permission, requestPermission] = useCameraPermissions();

    if (!permission) {
        // Camera permissions are still loading.
        return <View/>;
    }

    if (!permission.granted) {
        // Camera permissions are not granted yet.
        Alert.alert(
            "Camera Permission Required",
            "This app needs camera permission to scan QR codes. Would you like to grant permission?",
            [
                {
                    text: "Cancel",
                    style: "cancel",
                    onPress: () => router.back()
                },
                {
                    text: "Allow",
                    onPress: requestPermission
                }
            ]
        );
        return <View/>;
    }

    function toggleCameraFacing() {
        setFacing(current => (current === 'back' ? 'front' : 'back'));
    }

    return (
        <View style={styles.container}>

            <CameraView style={styles.camera} facing={facing}/>
            <View className="items-center justify-center absolute left-0  text-center w-full bottom-[30vh] z-10">
                <Text
                    className="  justify-center text-stone-300 text-xs font-bold font-['Roboto']   left-0  text-center w-full "
                    style={{
                        fontSize: scaleFont(13),
                        marginBottom: scaleFont(20)
                    }}>Scan the QR code on the device or user manual
                </Text>
                <TouchableOpacity
                    className="flex-row  bg-black/70 rounded-[19px] backdrop-blur-xs items-center justify-center "
                    style={{
                        width: scaleFont(245),
                        height: scaleFont(38)
                    }}>
                    <Text
                        className=" text-center justify-center text-stone-300  font-normal font-['Roboto'] "
                        style={{
                            fontSize: scaleFont(13)
                        }}>No
                        QR code available, add manually
                    </Text>
                    <View style={{
                        width: scaleFont(14),
                        height: scaleFont(14),
                        marginLeft: scaleFont(10)
                    }}>
                        <ArrowRightIcon></ArrowRightIcon>
                    </View>
                </TouchableOpacity>
            </View>
            <View className="absolute" style={{
                left: 0,
                width: '100%',
                top: 0,
                height: '20%',
                // backgroundColor: 'rgba(0, 0, 0, 0.2)',
            }}>
            </View>
            <View className="absolute items-center justify-center w-full" style={{
                top: '20%',
                left: 0,
                zIndex: 2,
                bottom: 0
            }}>

                <View className="relative" style={{
                    width: scaleFont(238),
                    height: scaleFont(238),
                }}>
                    <ScanIcon></ScanIcon>

                    <View className="absolute" style={{
                        left: '-50%',
                        width: '50%',
                        height: scaleFont(238),
                        // backgroundColor: 'rgba(0, 0, 0, 0.2)',
                    }}>

                    </View>

                    <View className="absolute" style={{
                        right: '-50%',
                        width: '50%',
                        height: scaleFont(238),
                        // backgroundColor: 'rgba(0, 0, 0, 0.2)',
                    }}>
                    </View>
                </View>
                <View style={{
                    left: 0,
                    width: '100%',
                    height: '50%',
                    // backgroundColor: 'rgba(0, 0, 0, 0.2)',
                }}>
                </View>
            </View>

            <View className="items-center justify-around absolute left-0  text-center w-full flex-row" style={{
                bottom: scaleFont(50),
                zIndex: 9
            }}>

                <TouchableOpacity style={{
                    width: scaleFont(46),
                    height: scaleFont(70)
                }}>
                    <AlbumIcon/>
                </TouchableOpacity>
                <TouchableOpacity style={{
                    width: scaleFont(54),
                    height: scaleFont(70)
                }}>
                    <FlashIcon/>
                </TouchableOpacity>
            </View>

            <View style={styles.header}>
                <TouchableOpacity onPress={() => {
                    router.back()
                }}>
                    <View style={{
                        width: scaleFont(24),
                        height: scaleFont(24),
                    }}>
                        <LeftArrowWhiteIcon/>
                    </View>
                </TouchableOpacity>
                <Text
                    className="text-center justify-center text-white  font-bold font-['Roboto'] leading-7 tracking-tight"
                    style={{
                        fontSize: scaleFont(18)
                    }}>Scan
                </Text>
                <View style={styles.back}></View>
            </View>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        position: 'relative',
    },
    header: {
        position: 'absolute',
        width: '100%',
        top: Platform.OS === 'android' ? Constants.statusBarHeight + 12 : 12,
        left: 0,
        height: 32,
        alignItems: 'center',
        justifyContent: 'space-between',
        flexDirection: 'row',
        backgroundColor: 'transparent',
        paddingHorizontal: scaleFont(20),
    },
    back: {
        width: scaleFont(24),
        height: scaleFont(24),
    },
    message: {
        textAlign: 'center',
        paddingBottom: 10,
    },
    camera: {
        flex: 1,
    },
});
