import React, {useState, useCallback} from 'react';
import {Box} from "@/components/ui/box";
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    Platform,
    Alert,
    ActivityIndicator,
    TextInput,
} from 'react-native';
import {Image} from "@/components/ui/image";
import {router} from "expo-router";
import BackIcon from "@/assets/icons/BackIcon";
import DeviceInfoIcon1 from "@/assets/images/deviceInfo/DeviceInfoIcon1";
import {scaleFont} from "@/styles/common";
import {back, copyTxt} from "@/utils";
import CopyBtn from "@/assets/images/common/CopyBtn";
import CustomNavBar from "@/components/common/NavBar";
import {debounce, throttle} from "@/utils/debounceThrottle";

export default function PageView() {
    // 状态管理
    const [isCopying, setIsCopying] = useState(false);
    const [isNavigating, setIsNavigating] = useState(false);
    const [streamUrl, setStreamUrl] = useState('https://polytronone.com/738492');
    const [live3dUrl, setLive3dUrl] = useState('https://polytronone.com/430-2d');
    const [location, setLocation] = useState('VIZZI0 2F-201');
    const [ipAddress, setIpAddress] = useState('192.168.200.187');

    // 复制文本处理函数
    const handleCopyText = useCallback((text: string) => {
        if (isCopying) return;
        
        setIsCopying(true);
        copyTxt(text);
        
        // 显示复制成功提示
        Alert.alert('复制成功', '链接已复制到剪贴板', [{ text: '确定' }]);
        
        // 1秒后重置状态
        setTimeout(() => {
            setIsCopying(false);
        }, 1000);
    }, [isCopying]);

    // 确认按钮点击
    const handleConfirm = useCallback(() => {
        if (isNavigating) return;
        
        setIsNavigating(true);
        router.replace('/auth/login');
        
        // 2秒后重置状态
        setTimeout(() => {
            setIsNavigating(false);
        }, 2000);
    }, [isNavigating]);

    // 防抖处理复制操作
    const debouncedCopy = useCallback(
        debounce(handleCopyText, 300),
        [handleCopyText]
    );

    // 节流处理确认操作
    const throttledConfirm = useCallback(
        throttle(handleConfirm, 1000),
        [handleConfirm]
    );

    // IP地址验证函数
    const validateIPAddress = useCallback((ip: string) => {
        const ipRegex = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
        return ipRegex.test(ip);
    }, []);

    // IP地址输入处理
    const handleIPAddressChange = useCallback((text: string) => {
        setIpAddress(text);
        // 可以在这里添加实时验证逻辑
        if (text && !validateIPAddress(text)) {
            // 可以显示警告或错误状态
            console.log('Invalid IP address format');
        }
    }, [validateIPAddress]);

    return (
        <>
            <CustomNavBar
                centerConfig={{
                    type: 'title',
                    title: 'Device Information',
                }}
                backgroundColor="#fff"
                titleStyle={{ color: '#000' }}

                leftConfig={ {
                    show: true
                }}
                showBorder={false}
                borderColor="#374151"
            />
            <ScrollView className="h-full w-full bg-white pb-5" showsVerticalScrollIndicator={false}
                        showsHorizontalScrollIndicator={false}>
                <View className="relative pb-8">

                    <View className="relative pl-5 pr-5">
                        <Text
                            className="justify-center text-gray-900 text-lg font-bold font-['Roboto'] leading-relaxed tracking-tight"
                            style={{fontSize:scaleFont(18)}}
                            >Camera
                            192.168.200.187
                        </Text>
                        <Text
                            className="justify-center text-slate-500 text-xs font-normal font-['Roboto']  tracking-tight"
                            style={{fontSize:scaleFont(12)}}
                            >VIZZI0
                            2F-201
                        </Text>
                        <View className=" bg-blue-600 rounded-xl inline-flex justify-center items-center gap-1 flex-row"
                              style={{
                                  width: scaleFont(97),
                                  height: scaleFont(26),
                                  marginTop: scaleFont(16),
                                  gap: scaleFont(4)
                              }}>
                            <View style={{
                                width: scaleFont(16),
                                height: scaleFont(16)
                            }}>
                                <DeviceInfoIcon1/>
                            </View>
                            <Text
                                className="justify-start text-white  font-normal font-['Roboto'] " style={{
                                fontSize: scaleFont(12)
                            }}>Connected
                            </Text>
                        </View>

                        <View style={{
                            marginTop: scaleFont(10)
                        }}>
                            <Text className="justify-start font-bold font-['Roboto']"
                                  style={styles.formTitle}>Stream URL
                            </Text>
                            <View
                                className=" h-12 relative bg-gray-50 rounded-2xl items-center justify-between flex-row"
                                style={{
                                    paddingLeft: scaleFont(16),
                                    paddingRight: scaleFont(16)
                                }}>
                                <TextInput
                                    className="w-[80%]  justify-start text-[#121A26]  font-normal font-['Roboto'] leading-tight"
                                    value={streamUrl}
                                    onChangeText={setStreamUrl}
                                    style={{
                                        color:'#121A26',
                                        fontSize: scaleFont(14),
                                        padding: 0,
                                        margin: 0
                                    }}
                                    placeholder="Enter stream URL"
                                    placeholderTextColor="#9CA3AF"
                                />
                                <TouchableOpacity 
                                    onPress={() => debouncedCopy(streamUrl)} 
                                    disabled={isCopying}
                                    style={{
                                        width: scaleFont(56),
                                        height: scaleFont(22),
                                        opacity: isCopying ? 0.6 : 1,
                                        justifyContent: 'center',
                                        alignItems: 'center'
                                    }}
                                >
                                    {isCopying ? (
                                        <ActivityIndicator size="small" color="#6B7280" />
                                    ) : (
                                        <CopyBtn/>
                                    )}
                                </TouchableOpacity>
                            </View>

                            <Text className="justify-start font-bold font-['Roboto']"
                                  style={styles.formTitle}>Live 3D URL
                            </Text>
                            <View
                                className=" h-12 relative bg-gray-50 rounded-2xl items-center justify-between flex-row"
                                style={{
                                    paddingLeft: scaleFont(16),
                                    paddingRight: scaleFont(16)
                                }}>
                                <TextInput
                                    className="w-[80%]  justify-start text-gray-900  font-normal font-['Roboto'] leading-tight"
                                    value={live3dUrl}
                                    onChangeText={setLive3dUrl}
                                    style={{
                                        color:'#121A26',
                                        fontSize: scaleFont(14),
                                        padding: 0,
                                        margin: 0
                                    }}
                                    placeholder="Enter 3D live URL"
                                    placeholderTextColor="#9CA3AF"
                                />
                                <TouchableOpacity 
                                    onPress={() => debouncedCopy(live3dUrl)} 
                                    disabled={isCopying}
                                    style={{
                                        width: scaleFont(56),
                                        height: scaleFont(22),
                                        opacity: isCopying ? 0.6 : 1,
                                        justifyContent: 'center',
                                        alignItems: 'center'
                                    }}
                                >
                                    {isCopying ? (
                                        <ActivityIndicator size="small" color="#6B7280" />
                                    ) : (
                                        <CopyBtn/>
                                    )}
                                </TouchableOpacity>
                            </View>

                            <Text className="justify-start font-bold font-['Roboto']"
                                  style={styles.formTitle}>Location
                            </Text>
                            <View
                                className=" h-12 relative bg-gray-50 rounded-2xl items-center justify-between flex-row"
                                style={{
                                    paddingLeft: scaleFont(16),
                                    paddingRight: scaleFont(16)
                                }}>
                                <TextInput
                                    className="w-[80%]  justify-start text-gray-900  font-normal font-['Roboto'] leading-tight"
                                    value={location}
                                    onChangeText={setLocation}
                                    style={{
                                        color:'#121A26',
                                        fontSize: scaleFont(14),
                                        padding: 0,
                                        margin: 0
                                    }}
                                    placeholder="Enter device location"
                                    placeholderTextColor="#9CA3AF"
                                />
                                {/*<TouchableOpacity */}
                                {/*    onPress={() => debouncedCopy(location)} */}
                                {/*    disabled={isCopying}*/}
                                {/*    style={{*/}
                                {/*        width: scaleFont(56),*/}
                                {/*        height: scaleFont(22),*/}
                                {/*        opacity: isCopying ? 0.6 : 1,*/}
                                {/*        justifyContent: 'center',*/}
                                {/*        alignItems: 'center'*/}
                                {/*    }}*/}
                                {/*>*/}
                                {/*    {isCopying ? (*/}
                                {/*        <ActivityIndicator size="small" color="#6B7280" />*/}
                                {/*    ) : (*/}
                                {/*        <CopyBtn/>*/}
                                {/*    )}*/}
                                {/*</TouchableOpacity>*/}
                            </View>
                            <Text className="justify-start font-bold font-['Roboto']"
                                  style={styles.formTitle}>IP Address
                            </Text>
                            <View
                                className=" h-12 relative bg-gray-50 rounded-2xl items-center justify-between flex-row"
                                style={{
                                    paddingLeft: scaleFont(16),
                                    paddingRight: scaleFont(16)
                                }}>
                                <TextInput
                                    className="w-[80%]  justify-start text-gray-900  font-normal font-['Roboto'] leading-tight"
                                    value={ipAddress}
                                    onChangeText={handleIPAddressChange}
                                    style={{
                                        color:'#121A26',
                                        fontSize: scaleFont(14),
                                        padding: 0,
                                        margin: 0
                                    }}
                                    placeholder="Enter IP address (e.g. 192.168.1.100)"
                                    placeholderTextColor="#9CA3AF"
                                    keyboardType="numeric"
                                    autoCapitalize="none"
                                    autoCorrect={false}
                                />
                                {/*<TouchableOpacity */}
                                {/*    onPress={() => debouncedCopy(ipAddress)} */}
                                {/*    disabled={isCopying}*/}
                                {/*    style={{*/}
                                {/*        width: scaleFont(56),*/}
                                {/*        height: scaleFont(22),*/}
                                {/*        opacity: isCopying ? 0.6 : 1,*/}
                                {/*        justifyContent: 'center',*/}
                                {/*        alignItems: 'center'*/}
                                {/*    }}*/}
                                {/*>*/}
                                {/*    {isCopying ? (*/}
                                {/*        <ActivityIndicator size="small" color="#6B7280" />*/}
                                {/*    ) : (*/}
                                {/*        <CopyBtn/>*/}
                                {/*    )}*/}
                                {/*</TouchableOpacity>*/}
                            </View>

                            <Text className="justify-start font-bold font-['Roboto']"
                                  style={styles.formTitle}>Camera Info
                            </Text>
                            <View style={styles.card}>
                                <View className="flex-row justify-between" style={styles.cardTxtContainer}>
                                    <Text className="" style={styles.cardLeftTxt}>Brand</Text>
                                    <Text style={styles.cardRightTxt}>Brand</Text>
                                </View>
                                <View className="flex-row justify-between" style={styles.cardTxtContainer}>
                                    <Text className="" style={styles.cardLeftTxt}>Model</Text>
                                    <Text style={styles.cardRightTxt}>DX-230</Text>
                                </View>
                                <View className="flex-row justify-between" style={styles.cardTxtContainer}>
                                    <Text className="" style={styles.cardLeftTxt}>Transfer Protocol</Text>
                                    <Text style={styles.cardRightTxt}>TCP</Text>
                                </View>
                                <View className="flex-row justify-between" style={styles.cardTxtContainer}>
                                    <Text className="" style={styles.cardLeftTxt}>Port</Text>
                                    <Text style={styles.cardRightTxt}>80</Text>
                                </View>
                            </View>

                            <Text className="justify-start font-bold font-['Roboto']"
                                  style={styles.formTitle}>Network Settings
                            </Text>
                            <View style={styles.card}>
                                <View className="flex-row justify-between" style={styles.cardTxtContainer}>
                                    <Text className="" style={styles.cardLeftTxt}>IP Address</Text>
                                    <Text style={styles.cardRightTxt}>192.168.1.100</Text>
                                </View>
                                <View className="flex-row justify-between" style={styles.cardTxtContainer}>
                                    <Text className="" style={styles.cardLeftTxt}>Subnet Mask</Text>
                                    <Text style={styles.cardRightTxt}>255.255.255.0</Text>
                                </View>
                                <View className="flex-row justify-between" style={styles.cardTxtContainer}>
                                    <Text className="" style={styles.cardLeftTxt}>Gateway</Text>
                                    <Text style={styles.cardRightTxt}>192.168.1.1</Text>
                                </View>

                            </View>

                            <Text className="justify-start font-bold font-['Roboto']"
                                  style={styles.formTitle}>Mainstream
                            </Text>
                            <View style={styles.card}>
                                <View className="flex-row justify-between" style={styles.cardTxtContainer}>
                                    <Text className="" style={styles.cardLeftTxt}>Encoder</Text>
                                    <Text style={styles.cardRightTxt}>Huawei</Text>
                                </View>
                                <View className="flex-row justify-between" style={styles.cardTxtContainer}>
                                    <Text className="" style={styles.cardLeftTxt}>Frame Rate</Text>
                                    <Text style={styles.cardRightTxt}>255.255.255.0</Text>
                                </View>
                                <View className="flex-row justify-between" style={styles.cardTxtContainer}>
                                    <Text className="" style={styles.cardLeftTxt}>Bit Rate</Text>
                                    <Text style={styles.cardRightTxt}>4mps</Text>
                                </View>
                                <View className="flex-row justify-between" style={styles.cardTxtContainer}>
                                    <Text className="" style={styles.cardLeftTxt}>Resolution</Text>
                                    <Text style={styles.cardRightTxt}>720x240</Text>
                                </View>

                            </View>


                            <Text className="justify-start font-bold font-['Roboto']"
                                  style={styles.formTitle}>Substream
                            </Text>
                            <View style={styles.card}>
                                <View className="flex-row justify-between" style={styles.cardTxtContainer}>
                                    <Text className="" style={styles.cardLeftTxt}>Encoder</Text>
                                    <Text style={styles.cardRightTxt}>Huawei</Text>
                                </View>
                                <View className="flex-row justify-between" style={styles.cardTxtContainer}>
                                    <Text className="" style={styles.cardLeftTxt}>Frame Rate</Text>
                                    <Text style={styles.cardRightTxt}>255.255.255.0</Text>
                                </View>
                                <View className="flex-row justify-between" style={styles.cardTxtContainer}>
                                    <Text className="" style={styles.cardLeftTxt}>Bit Rate</Text>
                                    <Text style={styles.cardRightTxt}>4mps</Text>
                                </View>
                                <View className="flex-row justify-between" style={styles.cardTxtContainer}>
                                    <Text className="" style={styles.cardLeftTxt}>Resolution</Text>
                                    <Text style={styles.cardRightTxt}>720x240</Text>
                                </View>

                            </View>
                        </View>
                    </View>

                </View>
            </ScrollView>
        </>

    );
};


const styles = StyleSheet.create({
    formTitle: {
        fontSize: scaleFont(14),
        marginBottom: scaleFont(11),
        marginTop: scaleFont(16),
        color: '#121A26'
    },
    headerTitle: {
        fontSize: scaleFont(18),
        color: '#121A26'
    },
    card: {
        backgroundColor: '#f9fafb',
        borderRadius: scaleFont(20),
        paddingLeft: scaleFont(16),
        paddingRight: scaleFont(16),
    },
    cardTxtContainer: {
        paddingTop: scaleFont(16),
        paddingBottom: scaleFont(16)
    },
    cardLeftTxt: {
        fontSize: scaleFont(14),
        color: '#121A26'
    },
    cardRightTxt: {
        fontSize: scaleFont(12),
        color: '#64748B'
    }
});