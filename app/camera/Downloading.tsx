import React, {useState, useCallback} from 'react';
import {Box} from "@/components/ui/box";
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
} from 'react-native';
import {Image} from "@/components/ui/image";
import {router} from "expo-router";

import {scaleFont} from "@/styles/common";
import {back} from "@/utils";
import PlayIcon from "@/assets/images/storage/playIcon";
import CloseIcon from "@/assets/images/down/CloseIcon";
import {Drawer, DrawerBackdrop, DrawerBody, DrawerContent, DrawerFooter} from "@/components/ui/drawer";
import CustomNavBar from "@/components/common/NavBar";
import {debounce, throttle} from "@/utils/debounceThrottle";

export default function PageView() {

    const [showDrawer, setShowDrawer] = useState(false);
    const [showDelDrawer, setShowDelDrawer] = useState(false);

    // 确认按钮点击 - 使用防抖处理，防止重复点击
    const handleConfirm = useCallback(debounce(() => {
        setShowDrawer(false);
        // 这里可以添加实际的取消所有下载逻辑
        console.log('确认取消所有下载');
    }, 300), []);

    // 重置/取消按钮点击 - 使用防抖处理
    const handleReset = useCallback(debounce(() => {
        setShowDrawer(false);
    }, 300), []);

    // 删除确认按钮点击 - 使用防抖处理
    const handleDel = useCallback(debounce(() => {
        setShowDelDrawer(false);
        // 这里可以添加实际的删除逻辑
        console.log('确认删除');
    }, 300), []);

    // 显示取消所有下载弹窗 - 使用节流处理，防止快速重复点击
    const handleShowCancelDrawer = useCallback(throttle(() => {
        setShowDrawer(true);
    }, 500), []);

    // 显示删除弹窗 - 使用节流处理
    const handleShowDeleteDrawer = useCallback(throttle(() => {
        setShowDelDrawer(true);
    }, 500), []);

    // 关闭弹窗 - 使用防抖处理
    const handleCloseDrawer = useCallback(debounce(() => {
        setShowDrawer(false);
    }, 200), []);

    const handleCloseDelDrawer = useCallback(debounce(() => {
        setShowDelDrawer(false);
    }, 200), []);

    const [list, setList] = useState<{
        time: string;
        desc: string;
        plan: number;
        thumbnail: any;
    }[]>([
        {
            time: '09/08/2025 09:36',
            desc: 'Downloading...8%',
            plan: 8,
            thumbnail: require('@/assets/videos/img.png'),
        },
        {
            time: '09/08/2025 09:36',
            desc: 'Downloading...8%',
            plan: 9,
            thumbnail: require('@/assets/videos/img_1.png'),
        },
        {
            time: '09/08/2025 09:36',
            desc: 'Downloading...8%',
            plan: 8,
            thumbnail: require('@/assets/videos/img_2.png'),
        },
        {
            time: '09/08/2025 09:36',
            desc: 'Downloading...8%',
            plan: 55,
            thumbnail: require('@/assets/videos/img.png'),
        },
        {
            time: '09/08/2025 09:36',
            desc: 'Downloading...8%',
            plan: 9,
            thumbnail: require('@/assets/videos/img_1.png'),
        },
        {
            time: '09/08/2025 09:36',
            desc: 'Downloading...8%',
            plan: 8,
            thumbnail: require('@/assets/videos/img_2.png'),
        },
        {
            time: '09/08/2025 09:36',
            desc: 'Downloading...8%',
            plan: 55,
            thumbnail: require('@/assets/videos/img.png'),
        },
        {
            time: '09/08/2025 09:36',
            desc: 'Downloading...8%',
            plan: 55,
            thumbnail: require('@/assets/videos/img_1.png'),
        },
        {
            time: '09/08/2025 09:36',
            desc: 'Downloading...8%',
            plan: 55,
            thumbnail: require('@/assets/videos/img_2.png'),
        },
        {
            time: '09/08/2025 09:36',
            desc: 'Downloading...8%',
            plan: 55,
            thumbnail: require('@/assets/videos/img.png'),
        }
    ])

    return (
        <>
            <CustomNavBar
                centerConfig={{
                    type: 'title',
                    title: 'Downloading',
                }}
                backgroundColor="#fff"
                titleStyle={{ color: '#000' }}
                leftConfig={ {
                    show: true
                }}
                showBorder={false}
                borderColor="#374151"
            />
            <View className="bg-white flex-row items-center justify-between pl-5 pr-5 " style={{
            }}>
                <Text
                    className="justify-center text-gray-900 font-bold font-['Roboto'] leading-normal tracking-tight"
                    style={{
                        fontSize: scaleFont(16)
                    }}>Download List
                </Text>
                <TouchableOpacity onPress={handleShowCancelDrawer}
                                  className="w-20 h-7 relative rounded-2xl items-center justify-center" style={{
                    width: scaleFont(74),
                    height: scaleFont(28),
                    backgroundColor: "#f9fafb"
                }}>
                    <Text
                        className="justify-center text-slate-500 text-xs font-bold font-['Roboto']  tracking-tight"
                        style={{
                            fontSize: scaleFont(12)
                        }}>Cancel
                        All
                    </Text>
                </TouchableOpacity>
            </View>
            <ScrollView className="h-full w-full bg-white pb-5" showsVerticalScrollIndicator={false}
                        showsHorizontalScrollIndicator={false}>
                <Box className="relative ">
                    <View className="" style={{
                        marginTop: scaleFont(24)
                    }}>
                        {
                            list.map((item, index) => {
                                return (
                                    <CardView 
                                        item={item} 
                                        key={index} 
                                        index={index}
                                        onDelete={handleShowDeleteDrawer}
                                    />
                                )
                            })
                        }
                    </View>
                </Box>
            </ScrollView>


            <Drawer
                isOpen={showDrawer}
                size="none"
                anchor="bottom"
                isKeyboardDismissable={true}
                onClose={handleCloseDrawer}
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
                                Cancel All
                            </Text>

                            <Text
                                className="text-center justify-start text-gray-900  font-normal font-['Roboto']  "
                                style={{
                                    fontSize: scaleFont(14),
                                    lineHeight: scaleFont(21),
                                    marginTop: scaleFont(28),
                                }}>
                                Cancel the download of all video lists?
                            </Text>

                            <View className="flex w-full flex-row items-center justify-between gap-2 mt-8 " style={{
                                marginTop: scaleFont(55)
                            }}>
                                <TouchableOpacity onPress={handleReset}
                                                  className="w-36 h-11 relative bg-slate-100 rounded-[48px]  items-center justify-center"
                                                  style={{
                                                      width: scaleFont(36, 4),
                                                      height: scaleFont(11, 4)
                                                  }}>
                                    <Text
                                        className="justify-center text-gray-900  font-bold font-['Roboto'] " style={{
                                        fontSize: scaleFont(16)
                                    }}>
                                        Not Now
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
                                        Cancel
                                    </Text>
                                </TouchableOpacity>
                            </View>

                        </View>

                    </DrawerBody>
                </DrawerContent>
            </Drawer>
            <Drawer
                isOpen={showDelDrawer}
                size="none"
                anchor="bottom"
                isKeyboardDismissable={true}
                onClose={handleCloseDelDrawer}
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
                                Delete
                            </Text>

                            <Text
                                className="text-center justify-start text-gray-900 text-sm font-normal font-['Roboto']  "
                                style={{
                                    fontSize: scaleFont(14),
                                    lineHeight: scaleFont(21),
                                    marginTop: scaleFont(28),
                                }}>
                                Confirm deletion?
                            </Text>

                            <View className="flex w-full flex-row items-center justify-between gap-2 mt-8 " style={{
                                marginTop: scaleFont(55)
                            }}>
                                <TouchableOpacity onPress={handleCloseDelDrawer}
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
                                    onPress={handleDel}>
                                    <Text
                                        className="text-center justify-center text-white font-bold font-['Roboto']"
                                        style={{
                                            fontSize: scaleFont(16)
                                        }}>
                                        Delete
                                    </Text>
                                </TouchableOpacity>
                            </View>

                        </View>

                    </DrawerBody>
                </DrawerContent>
            </Drawer>
        </>
    )
};


const styles = StyleSheet.create({
    headerTitle: {
        fontSize: scaleFont(18),
        color: '#121A26'
    },
});

const CardView = ({item, index, onDelete}: { item: any, index: number, onDelete: () => void }) => {
    return (
        <TouchableOpacity key={index} className="flex-row items-center justify-between pl-5 pr-5" style={{
            marginBottom: scaleFont(22)
        }}>
            <View className="flex-row items-center" style={{
                gap: scaleFont(20)
            }}>
                <View className="w-full " style={{
                    width: scaleFont(106),
                    height: scaleFont(68),
                    borderRadius: scaleFont(10),
                    overflow: 'hidden',
                }}>

                    <Image className="w-full h-full"
                           source={item.thumbnail}
                           alt="image"></Image>

                    <View
                        className="absolute bottom-2 left-2 flex-row items-center gap-2">
                        <View style={{
                            width: scaleFont(12),
                            height: scaleFont(12)
                        }}>
                            <PlayIcon/>
                        </View>
                        <Text
                            className="  justify-center text-white font-normal font-['Roboto']  " style={{
                            fontSize: scaleFont(10)
                        }}>00:06
                        </Text>
                    </View>
                </View>
                <View>
                    <Text
                        className="justify-center text-gray-900  font-bold font-['Roboto'] leading-tight tracking-tight"
                        style={{
                            fontSize: scaleFont(14)
                        }}>
                        {item.time}
                    </Text>
                    <Text
                        className="justify-center text-slate-500  font-normal font-['Roboto']  tracking-tight"
                        style={{
                            marginTop: scaleFont(4),
                            fontSize: scaleFont(12)
                        }}>Downloading...8{item.plan}%
                    </Text>
                    <View className="w-44 h-1 bg-slate-100 rounded-[3px]" style={{
                        marginTop: scaleFont(18)
                    }}>
                        <View className="h-1 bg-blue-600 rounded-[3px]" style={{
                            width: `${item.plan}%`
                        }}></View>
                    </View>
                </View>
            </View>
            <TouchableOpacity 
                onPress={onDelete}
                style={{
                    width: scaleFont(14),
                    height: scaleFont(14)
                }}
            >
                <CloseIcon/>
            </TouchableOpacity>


        </TouchableOpacity>

    )
}
