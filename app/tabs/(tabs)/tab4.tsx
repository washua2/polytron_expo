import React, {useMemo, useCallback, useState, useEffect} from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    Platform,
    SafeAreaView
} from 'react-native';
import {Image} from "@/components/ui/image";
import {router, type Href} from "expo-router";
import {scaleFont} from "@/styles/common";
// removed unused: back
import {LinearGradient} from 'expo-linear-gradient';
import AvatarIcon from "@/assets/images/tab4/AvatarIcon";
import AddIcon from "@/assets/images/tab4/AddIcon";
import AvatarBg from "@/assets/images/tab4/AvatarBg";
import SmallRightIcon from "@/assets/images/tab4/SmallRightIcon";
import RightIcon from "@/assets/images/scene/RightIcon";
import DeviceIcon from "@/assets/images/profile/DeviceIcon";
import HelpIcon from "@/assets/images/profile/HelpIcon";
import SetIcon from "@/assets/images/profile/SetIcon";
import Constants from "expo-constants";
import Skeleton, { SkeletonText } from '@/components/ui/skeleton';
import { debounce, throttle } from '@/utils/debounceThrottle';

const SETTINGS_LIST = [
    { name: 'Link to Other Platforms', icon: <DeviceIcon/>, path: "/device/SelectPlatform" },
    // { name: 'Voice Control',           icon: <ControlIcon/>, path: "/sys/VoiceControl" },
    { name: 'More Settings',           icon: <SetIcon/>,     path: "/sys/Settings" },
    { name: 'Help & Feedback',         icon: <HelpIcon/>,    path: "/sys/VoiceControl" },
];

export default function PageView() {

    // 预计算常用尺寸，避免重复调用 scaleFont
    const sizes = useMemo(() => ({
        s4: scaleFont(4),
        s5: scaleFont(5),
        s6: scaleFont(6),
        s12: scaleFont(12),
        s14: scaleFont(14),
        s15: scaleFont(15),
        s16: scaleFont(16),
        s18: scaleFont(18),
        s20: scaleFont(20),
        s24: scaleFont(24),
        s30: scaleFont(30),
        s32: scaleFont(32),
        s52: scaleFont(52),
        s84: scaleFont(84),
        s144: scaleFont(144),
    }), []);

    const setList = SETTINGS_LIST;

    // 节流页面跳转 - 500ms 间隔
    const throttledGoDetail = useMemo(
        () => throttle((path: Href) => {
            router.push(path);
        }, 500),
        []
    );

    const handleGoDetail = useCallback((path: Href) => () => {
        throttledGoDetail(path);
    }, [throttledGoDetail]);

    // 节流头像点击跳转 - 500ms 间隔
    const throttledAvatarClick = useMemo(
        () => throttle(() => {
            router.push('/profile/edit');
        }, 500),
        []
    );

    const handleAvatarClick = useCallback(() => {
        throttledAvatarClick();
    }, [throttledAvatarClick]);

    // 简单的加载状态，可接入真实数据加载完成后置为 false
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 700);
        return () => clearTimeout(timer);
    }, []);

    return (
        <>
            <LinearGradient
                colors={['#fff', '#f7f8fa']} // 从 #FFF 到 #F9FAFB
                start={{x: 0, y: 0}}          // 渐变起点（左上角）
                end={{x: 0, y: 1}}            // 渐变终点（左下角）
                style={{flex: 1}}             // 填充整个容器
                className="h-full "
            >
                <View className="absolute top-0  left-0 bottom-0 right-0 w-[100vw] h-[100vh] z-1 ">
                    <SafeAreaView style={{
                        backgroundColor: 'transparent',
                        paddingTop: Platform.OS === 'android' ? Constants.statusBarHeight : 0,
                    }}>
                    </SafeAreaView>
                    <ScrollView className="h-full w-full  pb-5" showsVerticalScrollIndicator={false}
                                showsHorizontalScrollIndicator={false}>

                        <View className="relative " style={{
                            paddingLeft: sizes.s20,
                            paddingRight: sizes.s20,
                            marginBottom: scaleFont(160)
                        }}>


                            <TouchableOpacity onPress={handleAvatarClick}
                                              className="flex-row items-center" style={{
                                marginTop: sizes.s24
                            }}>
                                {loading ? (
                                    <>
                                        <View className=" items-center justify-center" style={{
                                            width: sizes.s84,
                                            height: sizes.s84,
                                            marginRight: sizes.s16
                                        }}>
                                            <Skeleton width={sizes.s84} height={sizes.s84} borderRadius={sizes.s84/2} />
                                        </View>
                                        <View style={{ flex: 1 }}>
                                            <SkeletonText lines={1} width="50%" height={scaleFont(22)} style={{ marginBottom: sizes.s6 }} />
                                            <SkeletonText lines={1} width="70%" height={sizes.s14} />
                                        </View>
                                    </>
                                ) : (
                                    <>
                                        <View className=" items-center justify-center" style={{
                                            width: sizes.s84,
                                            height: sizes.s84,
                                            marginRight: sizes.s16
                                        }}>
                                            <View className="absolute left-0 top-0" style={{
                                                width: sizes.s84,
                                                height: sizes.s84,
                                            }}>
                                                <AvatarBg/>
                                            </View>
                                            <Image className="w-[52px] h-[52px]" size="none" alt='img' style={{
                                                width: sizes.s52,
                                                height: sizes.s52,
                                            }} source={require('@/assets/images/temp/avatar.png')}></Image>
                                        </View>
                                        <View>
                                            <View className="flex-row items-center" style={{}}>
                                                <Text
                                                    className="justify-center text-gray-900  font-bold font-['Roboto'] leading-loose tracking-tight"
                                                    style={{
                                                        fontSize: scaleFont(22)
                                                    }}>Mark
                                                    Simmons
                                                </Text>
                                                <View style={{
                                                    width: sizes.s5,
                                                    maxHeight: sizes.s18,
                                                    marginLeft: sizes.s6,
                                                    marginTop: sizes.s4
                                                }}>
                                                    <SmallRightIcon/>
                                                </View>
                                            </View>

                                            <Text
                                                className="justify-start text-slate-500  font-normal font-['Roboto'] leading-tight tracking-tight"
                                                style={{
                                                    fontSize: sizes.s14

                                                }}>Mark Simmons@gmail.com
                                            </Text>
                                        </View>
                                    </>
                                )}
                            </TouchableOpacity>


                            <View
                                className=" flex-row items-center justify-between w-full h-20 bg-white rounded-[20px]  backdrop-blur-[6px]"
                                style={{
                                    paddingLeft: sizes.s16,
                                    paddingRight: sizes.s16,
                                    marginTop: sizes.s30,
                                    boxShadow: '0 6px 36px 0 rgba(198, 203, 220, 0.20)'
                                }}>

                                {loading ? (
                                    <>
                                        <View style={{ width: '50%' }}>
                                            <SkeletonText lines={1} width="60%" height={sizes.s15} style={{ marginBottom: sizes.s4 }} />
                                            <SkeletonText lines={1} width="40%" height={sizes.s12} />
                                        </View>
                                        <View className="flex-row items-center">
                                            <Skeleton width={sizes.s32} height={sizes.s32} borderRadius={sizes.s32/2} />
                                            <Skeleton width={sizes.s32} height={sizes.s32} borderRadius={sizes.s32/2} style={{ marginLeft: -scaleFont(8) }} />
                                            <Skeleton width={sizes.s32} height={sizes.s32} borderRadius={sizes.s32/2} style={{ marginLeft: -scaleFont(8) }} />
                                        </View>
                                    </>
                                ) : (
                                    <>
                                        <View>
                                            <Text
                                                className="justify-center text-gray-900 text-base font-bold font-['Roboto'] leading-snug tracking-tight"
                                                style={{
                                                    fontSize: sizes.s15
                                                }}>hid92356590
                                            </Text>
                                            <Text
                                                className="justify-center text-slate-500 text-xs font-normal font-['Roboto']  tracking-tight"
                                                style={{
                                                    fontSize: sizes.s12,
                                                    marginTop: sizes.s4
                                                }}>Scene
                                                Members(2)
                                            </Text>
                                        </View>
                                        <View className="flex-row items-center">
                                            <View style={{
                                                width: sizes.s32,
                                                height: sizes.s32
                                            }}>
                                                <AvatarIcon/>
                                            </View>
                                            <View style={{
                                                width: sizes.s32,
                                                height: sizes.s32,
                                                marginLeft: -scaleFont(8)
                                            }}>
                                                <AvatarIcon/>
                                            </View>
                                            <View style={{
                                                width: sizes.s32,
                                                height: sizes.s32,
                                                marginLeft: -scaleFont(8)
                                            }}>
                                                <AddIcon/>
                                            </View>
                                        </View>
                                    </>
                                )}
                            </View>

                            {/* <View className="w-full bg-transparent" style={{
                                height: sizes.s144,
                                marginTop: sizes.s16,
                            }}>
                                <Image size="none" className='w-full h-full' source={require('@/assets/images/tab4/img.png')}
                                       style={{
                                           height: sizes.s144,
                                           marginTop: sizes.s16,
                                       }}
                                       alt="img"/>
                            </View> */}


                            <View
                                className="w-full bg-white rounded-[20px]  backdrop-blur-[6px]"
                                style={{
                                    paddingTop: sizes.s16,
                                    boxShadow: '0 6px 36px 0 rgba(198, 203, 220, 0.20)',
                                    marginTop: scaleFont(16)
                                }}>

                                {
                                    setList.map((item, index) => {
                                        return (
                                            <TouchableOpacity onPress={handleGoDetail(item.path as Href)}
                                                              className="flex-row justify-between items-center"
                                                              key={index} style={{
                                                height: scaleFont(36),
                                                paddingRight: sizes.s16,
                                                paddingLeft: sizes.s16,
                                                marginBottom: sizes.s16
                                            }}>
                                                <View className="flex-row  items-center">
                                                    <View
                                                        className="w-8 h-8 relative bg-slate-100 rounded-lg overflow-hidden"
                                                        style={{
                                                            width: sizes.s32,
                                                            height: sizes.s32,
                                                            marginRight: sizes.s16
                                                        }}>
                                                        {item.icon}
                                                    </View>
                                                    <Text
                                                        className="justify-center text-gray-900 text-sm font-medium font-['Roboto'] leading-tight tracking-tight"
                                                        style={{
                                                            fontSize: sizes.s14
                                                        }}>
                                                        {item.name}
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
                                            </TouchableOpacity>
                                        )
                                    })
                                }


                            </View>


                        </View>


                    </ScrollView>
                </View>
            </LinearGradient>
        </>

    );
};


const styles = StyleSheet.create({
    headerTitle: {
        fontSize: scaleFont(18),
        color: '#121A26'
    },
    cardTxt: {
        fontSize: scaleFont(12),
        color: '#0065FD'
    },
    tabText: {
        fontSize: scaleFont(16),
        color: '#64748B'
    }
});
