import React, {useState, useCallback} from 'react';
import {Box} from "@/components/ui/box";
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
import AddIcon from "@/assets/images/scene/AddIcon";
import RightIcon from "@/assets/images/scene/RightIcon";
import {scaleFont} from "@/styles/common";
import {back} from "@/utils";
import {Drawer, DrawerBackdrop, DrawerBody, DrawerContent, DrawerFooter} from "@/components/ui/drawer";
import {Input, InputField} from "@/components/ui/input";
import CustomNavBar from "@/components/common/NavBar";
import XSwitch from "@/components/common/XSwitch";
import {debounce, throttle} from "@/utils/debounceThrottle";

export default function PageView() {

    const [isEnabled, setIsEnabled] = useState(false);
    const [showAddDrawer, setShowAddDrawer] = useState(false);

    // 使用节流优化开关切换操作
    const handleSwitchChange = useCallback(throttle((value: boolean) => {
        setIsEnabled(value);
        // 这里可以添加开关状态变化的API调用
        console.log('开关状态变化:', value);
    }, 300), []);

    // 使用防抖优化确认按钮点击
    const handleConfirm = useCallback(debounce(() => {
        console.log('确认操作');
        setShowAddDrawer(false);
        // 这里可以添加确认后的API调用
    }, 200), []);

    // 使用防抖优化导航操作
    const handleNavigateToMembers = useCallback(debounce(() => {
        router.push('/scene/Members');
    }, 200), []);

    // 使用防抖优化抽屉操作
    const handleShowAddDrawer = useCallback(debounce(() => {
        setShowAddDrawer(true);
    }, 200), []);

    const handleCloseAddDrawer = useCallback(debounce(() => {
        setShowAddDrawer(false);
    }, 200), []);

    return (
        <>
            <CustomNavBar
                centerConfig={{
                    type: 'title',
                    title: 'Management',
                }}
                backgroundColor="#fff"
                titleStyle={{ color: '#000' }}

                leftConfig={ {
                    show: true
                }}
                rightConfig={{
                    show: true,
                    icon: <TouchableOpacity onPress={handleShowAddDrawer} className="w-6">
                        <AddIcon/>
                    </TouchableOpacity>,
                }}
                showBorder={false}
                borderColor="#374151"
            />
            <ScrollView className="h-full w-full bg-white pb-5" showsVerticalScrollIndicator={false}
                        showsHorizontalScrollIndicator={false}>
                <View className="relative " style={{
                    paddingLeft: scaleFont(20),
                    paddingRight: scaleFont(20),
                    paddingTop: scaleFont(16),
                }}>

                    <TouchableOpacity onPress={handleNavigateToMembers} style={styles.card}>
                        <View>
                            <Text className="font-bold " style={styles.cardTitle}>
                                VIZZl0 Group
                            </Text>
                            <Text className="mt-1" style={styles.cardDesc}>
                                6 rooms | 2 devices
                            </Text>
                        </View>
                        <View>

                            <View style={{
                                width: scaleFont(16),
                                height: scaleFont(16),
                            }}>
                                <RightIcon/>
                            </View>
                        </View>
                    </TouchableOpacity>

                    <View style={styles.card}>
                        <View>
                            <Text className="font-bold " style={styles.cardTitle}>
                                Automatic member switching
                            </Text>
                            <Text className=" mt-1" style={styles.cardDesc}>
                                Automatically switch linked households
                            </Text>
                            <Text className=" " style={styles.cardDesc}>
                                based on location and usage habits
                            </Text>
                        </View>
                        <View>
                            <XSwitch value={isEnabled} onChange={handleSwitchChange} />
                        </View>
                    </View>
                </View>
            </ScrollView>
            <Drawer
                isOpen={showAddDrawer}
                size="none"
                anchor="bottom"
                isKeyboardDismissable={true}
                onClose={handleCloseAddDrawer}
            >
                <DrawerBackdrop className=""/>
                <DrawerContent className="rounded-t-lg pt-0 " style={{
                    borderTopLeftRadius: 24,
                    borderTopRightRadius: 24,
                }}>
                    <DrawerBody className="px-3  bg-white pt-0 pb-0">
                        <View className="items-center justify-center">
                            <Box data-layer="Divider" className="Divider w-10 h-1.5 bg-gray-200 rounded-full "></Box>

                            <Text
                                className="text-center justify-center text-gray-900 text-base  font-['Roboto'] font-bold mt-5"
                                style={{
                                    fontSize: scaleFont(16)
                                }}>
                                Create New Scene Member
                            </Text>

                            <View className=" w-full" style={{
                                marginTop: scaleFont(18)
                            }}>
                                <Input
                                    className="w-full relative bg-gray-50 rounded-[73px] border-0 overflow-hidden"
                                    variant="outline"
                                    size="md"
                                    isDisabled={false}
                                    isReadOnly={false}
                                    style={{
                                        height: scaleFont(48),
                                        paddingLeft: scaleFont(20)
                                    }}
                                >
                                    <InputField
                                        className=" justify-start text-gray-900 text-sm font-normal font-['Roboto'] rounded-[73px]"
                                        placeholderClassName="justify-start text-slate-400 text-sm font-normal font-['Roboto']"
                                        placeholder="Please enter the room name"
                                        style={{
                                            fontSize: scaleFont(14),
                                        }}
                                    />
                                </Input>
                            </View>

                            <View className="flex w-full flex-row items-center justify-between gap-2 mt-8 " style={{
                                marginTop: scaleFont(55)
                            }}>
                                <TouchableOpacity onPress={handleCloseAddDrawer}
                                                  className="w-36 h-11 relative bg-slate-100 rounded-[48px]  items-center justify-center"
                                                  style={{
                                                      width: scaleFont(36, 4),
                                                      height: scaleFont(11, 4)
                                                  }}>
                                    <Text
                                        className="justify-center text-gray-900  font-bold font-['Roboto'] " style={{
                                        fontSize: scaleFont(16)
                                    }}>
                                        Cancel
                                    </Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    className="w-36 h-11 relative bg-gray-900 rounded-[48px] items-center justify-center"
                                    style={{
                                        width: scaleFont(36, 4),
                                        height: scaleFont(11, 4)
                                    }}
                                    onPress={handleConfirm}>
                                    <Text
                                        className="text-center justify-center text-white font-bold font-['Roboto']"
                                        style={{
                                            fontSize: scaleFont(16)
                                        }}>
                                        Confirm
                                    </Text>
                                </TouchableOpacity>
                            </View>

                        </View>

                    </DrawerBody>
                </DrawerContent>
            </Drawer>
        </>

    );
};


const styles = StyleSheet.create({
    headerTitle: {
        fontSize: scaleFont(18),
        color: '#121A26'
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#F9FAFB',
        borderRadius: scaleFont(20),
        paddingTop: scaleFont(14),
        paddingBottom: scaleFont(14),
        paddingLeft: scaleFont(16),
        paddingRight: scaleFont(16),
        marginBottom: scaleFont(12)
    },
    cardTitle: {
        fontSize: scaleFont(16),
        color: '#121A26'
    },
    cardDesc: {
        fontSize: scaleFont(12),
        color: '#64748B',
    },
});