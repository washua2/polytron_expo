import React, {memo, useMemo, useState, useCallback} from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    ScrollView, StyleSheet
} from 'react-native';
import {Image} from "@/components/ui/image";
import {router} from "expo-router";
import {Input, InputField, InputSlot} from "@/components/ui/input";
import BackIcon from "@/assets/icons/BackIcon";
import SearchIcon from "@/assets/icons/SearchIcon";
import {SvgXml} from "react-native-svg";
import {Box} from "@/components/ui/box";
import {scaleFont} from "@/styles/common";
import {Drawer, DrawerBackdrop, DrawerBody, DrawerContent, DrawerFooter} from "@/components/ui/drawer";
import RightIcon from "@/assets/images/scene/RightIcon";
import XSwitch from "@/components/common/XSwitch";
import CustomNavBar from "@/components/common/NavBar";
import {debounce, throttle} from "@/utils/debounceThrottle";
import {useAppContext} from "@/context/AppContext";

const TitleView = memo(({title}: { title: string }) => (
    <Text
        className="justify-center text-slate-500 text-sm font-bold font-['Roboto'] leading-tight tracking-tight"
        style={{
            fontSize: scaleFont(14),
            marginTop: scaleFont(24),
            marginBottom: scaleFont(12),
        }}>
        {title}
    </Text>
));

const SelectPlatformView = () => {
    const {authActions, dispatch} = useAppContext();
    const [soundEnabled, setSoundEnabled] = useState(false);
    const [showLogoutDrawer, setShowLogoutDrawer] = useState(false);

    // 防抖处理开关状态变化
    const debouncedSoundToggle = useCallback(
        debounce((value: boolean) => {
            console.log('声音设置已更改:', value);
            // 这里可以添加保存到本地存储或发送到服务器的逻辑
        }, 300),
        []
    );

    // 节流处理导航点击
    const throttledNavigation = useCallback(
        throttle((path: any) => {
            router.push(path);
        }, 500),
        []
    );

    const handleSoundToggle = (value: boolean) => {
        setSoundEnabled(value);
        debouncedSoundToggle(value);
    };

    const handleSignOut = useCallback(async () => {
        try {
            await authActions.logout(dispatch);
            router.replace('/auth/login');
        } catch (e) {
            console.error('Sign out failed:', e);
        }
    }, [authActions, dispatch]);

    // 显示退出登录确认弹窗
    const handleShowLogoutConfirm = useCallback(() => {
        setShowLogoutDrawer(true);
    }, []);

    // 确认退出登录
    const handleConfirmLogout = useCallback(() => {
        setShowLogoutDrawer(false);
        handleSignOut();
    }, [handleSignOut]);

    // 取消退出登录
    const handleCancelLogout = useCallback(() => {
        setShowLogoutDrawer(false);
    }, []);

    return (
        <View className="w-full h-full" style={{
            backgroundColor: '#fff'
        }}>
            <CustomNavBar
                centerConfig={{
                    type: 'title',
                    title: 'Settings',
                }}
                backgroundColor="#fff"
                titleStyle={{color: '#000'}}

                leftConfig={{
                    show: true
                }}
                showBorder={false}
                borderColor="#374151"
            />
            <ScrollView className="w-full" showsVerticalScrollIndicator={false}
                        showsHorizontalScrollIndicator={false}>
                <View className="relative" style={{
                    paddingLeft: scaleFont(20),
                    paddingRight: scaleFont(20),
                    marginBottom: scaleFont(120),
                }}>
                    <Text
                        className="justify-center text-slate-500 text-sm font-bold font-['Roboto'] leading-tight tracking-tight"
                        style={{
                            fontSize: scaleFont(14),
                            marginTop: scaleFont(16),
                            marginBottom: scaleFont(12),
                        }}>
                        General
                    </Text>
                    <View
                        className="  bg-white rounded-[20px] " style={{
                            backgroundColor: "#f9fafb"
                    }}>
                        <TouchableOpacity onPress={() => throttledNavigation('/message/CameraNotifications')}
                                          className=" w-full flex-row justify-between items-center"
                                          style={[styles.box]}>
                            <View className=" " style={{
                                maxWidth: '60%'
                            }}>
                                <Text
                                    className="justify-center text-gray-900 font-medium font-['Roboto']  text-nowrap"
                                    style={[styles.boxLeftTxt]}>Notification settings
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
                        <TouchableOpacity onPress={() => throttledNavigation('/sys/SecuritySettings')}
                                          className=" w-full flex-row justify-between items-center"
                                          style={[styles.box]}>
                            <View className=" " style={{
                                maxWidth: '80%'
                            }}>
                                <Text
                                    className="justify-center text-gray-900  font-medium font-['Roboto']  text-nowrap"
                                    style={[styles.boxLeftTxt]}>Security settings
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
              
                    </View>
                    <TitleView title="Scenes and Devices"></TitleView>
                    <View
                        className="  bg-white rounded-[20px] " style={{
                        backgroundColor: "#f9fafb"
                    }}>
       
                        <TouchableOpacity onPress={() => throttledNavigation('/sys/MemberManagement')}
                                          className=" w-full flex-row justify-between items-center"
                                          style={[styles.box]}>
                            <View className=" " style={{
                                maxWidth: '80%'
                            }}>
                                <Text
                                    className="justify-center text-gray-900  font-medium font-['Roboto']  text-nowrap"
                                    style={[styles.boxLeftTxt]}>Member Management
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
                        <View
                            className=" w-full flex-row justify-between items-center"
                            style={[styles.box]}>
                            <View className=" " style={{
                                maxWidth: '80%'
                            }}>
                                <Text
                                    className="justify-center text-gray-900  font-medium font-['Roboto']  text-nowrap"
                                    style={[styles.boxLeftTxt]}>On/off sound
                                </Text>
                            </View>
                            <XSwitch value={soundEnabled} onChange={handleSoundToggle}></XSwitch>

                        </View>
                    </View>
                    <TitleView title="Language & region"></TitleView>
                    <View
                        className="  bg-white rounded-[20px]" style={{
                        backgroundColor: "#f9fafb"
                    }}>
                        <TouchableOpacity onPress={() => throttledNavigation('/sys/Region')}
                                          className=" w-full flex-row justify-between items-center"
                                          style={[styles.box]}>
                            <View className=" " style={{
                                maxWidth: '80%'
                            }}>
                                <Text
                                    className="justify-center text-gray-900  font-medium font-['Roboto']  text-nowrap"
                                    style={[styles.boxLeftTxt]}>Region
                                </Text>
                            </View>
                            <View className="flex-row items-center justify-end">
                                <Text style={{
                                    color: "#64748B",
                                    fontSize: scaleFont(12),
                                    marginRight: scaleFont(8)
                                }}>Chinese mainland</Text>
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
                        <TouchableOpacity onPress={() => throttledNavigation('/sys/SetLanguage')}
                                          className=" w-full flex-row justify-between items-center"
                                          style={[styles.box]}>
                            <View className=" " style={{
                                maxWidth: '80%'
                            }}>
                                <Text
                                    className="justify-center text-gray-900  font-medium font-['Roboto']  text-nowrap"
                                    style={[styles.boxLeftTxt]}>Language
                                </Text>
                            </View>
                            <View className="flex-row items-center justify-end">
                                <Text style={{
                                    color: "#64748B",
                                    fontSize: scaleFont(12),
                                    marginRight: scaleFont(8)
                                }}>English</Text>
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
                    <TitleView title="Privacy and security"></TitleView>
                    <View
                        className="  bg-white rounded-[20px] " style={{
                        backgroundColor: "#f9fafb"
                    }}>
                        <TouchableOpacity onPress={() => throttledNavigation('/sys/PermissionManagement')}
                                          className=" w-full flex-row justify-between items-center"
                                          style={[styles.box]}>
                            <View className=" " style={{
                                maxWidth: '80%'
                            }}>
                                <Text
                                    className="justify-center text-gray-900  font-medium font-['Roboto']  text-nowrap"
                                    style={[styles.boxLeftTxt]}>System permissions management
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
               
                        <TouchableOpacity onPress={() => throttledNavigation('/message/SceneNotification')}
                                          className=" w-full flex-row justify-between items-center"
                                          style={[styles.box]}>
                            <View className=" " style={{
                                maxWidth: '80%'
                            }}>
                                <Text
                                    className="justify-center text-gray-900  font-medium font-['Roboto']  text-nowrap"
                                    style={[styles.boxLeftTxt]}>Privacy policy summary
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
                    </View>
                    <TitleView title="About"></TitleView>
                    <View
                        className="  bg-white rounded-[20px] " style={{
                        backgroundColor: "#f9fafb"
                    }}>
                        <TouchableOpacity onPress={() => throttledNavigation('/sys/PolytronAbout')}
                                          className=" w-full flex-row justify-between items-center"
                                          style={[styles.box]}>
                            <View className=" " style={{
                                maxWidth: '80%'
                            }}>
                                <Text
                                    className="justify-center text-gray-900  font-medium font-['Roboto']  text-nowrap"
                                    style={[styles.boxLeftTxt]}>About POLYTRON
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
                        <TouchableOpacity
                            className=" w-full flex-row justify-between items-center"
                            style={[styles.box]}>
                            <View className=" " style={{
                                maxWidth: '80%'
                            }}>
                                <Text
                                    className="justify-center text-gray-900  font-medium font-['Roboto']  text-nowrap"
                                    style={[styles.boxLeftTxt]}>Check for updates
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
                    </View>
                </View>
            </ScrollView>


            <View className='absolute bottom-5 left-0 right-0 items-center justify-center '>
                <TouchableOpacity onPress={handleShowLogoutConfirm}
                                  className="w-[90%] h-14  bg-slate-100 rounded-[32px] inline-flex justify-center items-center gap-2.5">
                    <Text className="text-center text-gray-900  font-bold font-['Roboto'] leading-tight tracking-tight"
                          style={{
                              fontSize: scaleFont(16),
                          }}>Sign Out</Text>
                </TouchableOpacity>
            </View>

            {/* 退出登录确认弹窗 */}
            <Drawer
                isOpen={showLogoutDrawer}
                size="none"
                anchor="bottom"
                isKeyboardDismissable={true}
                onClose={handleCancelLogout}
            >
                <DrawerBackdrop className=""/>
                <DrawerContent className="rounded-t-lg pt-0 px-3" style={{
                    borderTopLeftRadius: 24,
                    borderTopRightRadius: 24,
                }}>
                    <DrawerBody className="px-0 bg-white pt-0">
                        <View className="items-center justify-center">
                            <Box data-layer="Divider" className="Divider w-10 h-1.5 bg-gray-200 rounded-full"></Box>

                            <View className="mt-5" style={{
                                marginTop: scaleFont(20)
                            }}>
                                <Text
                                    className="text-center justify-start text-gray-900 font-['Roboto'] font-bold"
                                    style={{
                                        fontSize: scaleFont(16),
                                    }}>
                                    Exit
                                </Text>
                            </View>
                            <Text
                                className="w-full text-center justify-start  font-normal font-['Roboto'] "
                                style={{
                                    fontSize: scaleFont(14),
                                    marginTop: scaleFont(16),
                                    lineHeight: scaleFont(20),
                                    color: '#121A26'
                                }}>
                                Are you sure you want to log out?
                            </Text>

                            <View className="flex w-full flex-row items-center justify-between gap-2 mt-8 px-6 "
                                  style={{
                                      marginTop: scaleFont(30)
                                  }}>
                                <TouchableOpacity
                                    onPress={handleCancelLogout}
                                    className="relative bg-slate-100 rounded-[48px] items-center justify-center"
                                    style={{
                                        width: scaleFont(36, 4),
                                        height: scaleFont(11, 4)
                                    }}>
                                    <Text
                                        className="justify-center text-gray-900 text-base font-bold font-['Roboto'] "
                                        style={{
                                            fontSize: scaleFont(16)
                                        }}>Cancel
                                    </Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    onPress={handleConfirmLogout}
                                    className="relative bg-gray-900 rounded-[48px] items-center justify-center"
                                    style={{
                                        width: scaleFont(36, 4),
                                        height: scaleFont(11, 4)
                                    }}>
                                    <Text
                                        className="text-center justify-center text-base-primary-foreground text-white font-bold font-['Roboto'] "
                                        style={{
                                            fontSize: scaleFont(16)
                                        }}>Exit
                                    </Text>
                                </TouchableOpacity>
                            </View>

                        </View>

                    </DrawerBody>
                    <DrawerFooter>

                    </DrawerFooter>
                </DrawerContent>
            </Drawer>
        </View>
    );
};

export default SelectPlatformView;

const styles = StyleSheet.create({
    headerTitle: {
        fontSize: scaleFont(18),
        color: '#121A26'
    },
    box: {
        height: scaleFont(60),
        paddingRight: scaleFont(16),
        paddingLeft: scaleFont(16),
    },
    boxLeftTxt: {
        fontSize: scaleFont(14),
        color: '#121A26'
    },
});