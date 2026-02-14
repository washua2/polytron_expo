import React, {useState, useCallback} from 'react';
import {Box} from "@/components/ui/box";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ScrollView, Platform, SafeAreaView,
} from 'react-native';
import {Image} from "@/components/ui/image";
import {Button} from "@/components/ui/button";
import {router} from "expo-router";
import BackIcon from "@/assets/icons/BackIcon";
import EditIcon from "@/assets/images/storage/editIcon";
import RiliIcon from "@/assets/images/storage/riliIcon";
import PlayIcon from "@/assets/images/storage/playIcon";
import SdCardImg from "@/assets/images/storage/sdCardImg";
import TableImg from "@/assets/images/storage/TableImg.svg";
import {scaleFont} from "@/styles/common";
import {SvgXml} from "react-native-svg";
import DatePickerModal from "@/components/common/DatePickerModal";
import dayjs from "dayjs";
import Constants from "expo-constants";
import {debounce, throttle} from "@/utils/debounceThrottle";

const styles = StyleSheet.create({
    navTxt: {
        justifyContent: 'center',
        alignItems: 'center',
        fontSize: scaleFont(18)
    },
});

const VerifyCode = () => {
    const [visible, setVisible] = useState(false);
    const [selectedDate, setSelectedDate] = useState<string>(dayjs().format('YYYY-MM-DD'));
    const [currentNav, setCurrentNav] = useState(0)
    
    const navList = [
        {
            name: 'Cloud',
            title: 'All Videos'
        },
        {
            name: "Local",
            title: 'Downloaded'
        },
        {
            name: 'SD card'
        }
    ]

    // 视频数据数组
    const videoData = [
        {
            id: 1,
            thumbnail: require('@/assets/videos/img.png'),
            duration: '00:06',
            timestamp: '15:21',
            date: '08/08',
            title: 'Front Door Camera'
        },
        {
            id: 2,
            thumbnail: require('@/assets/videos/img_1.png'),
            duration: '00:12',
            timestamp: '14:35',
            date: '08/08',
            title: 'Backyard View'
        },
        {
            id: 3,
            thumbnail: require('@/assets/videos/img_2.png'),
            duration: '00:08',
            timestamp: '13:42',
            date: '08/08',
            title: 'Living Room'
        },
        {
            id: 4,
            thumbnail: require('@/assets/videos/img_1.png'),
            duration: '00:15',
            timestamp: '12:18',
            date: '08/08',
            title: 'Kitchen Area'
        },
        {
            id: 5,
            thumbnail: require('@/assets/videos/img_2.png'),
            duration: '00:22',
            timestamp: '11:55',
            date: '08/08',
            title: 'Garage Entrance'
        },
        {
            id: 6,
            thumbnail: require('@/assets/videos/img.png'),
            duration: '00:09',
            timestamp: '10:33',
            date: '08/08',
            title: 'Side Yard'
        },
        {
            id: 7,
            thumbnail: require('@/assets/videos/img_2.png'),
            duration: '00:18',
            timestamp: '09:47',
            date: '08/08',
            title: 'Driveway'
        },
        {
            id: 8,
            thumbnail: require('@/assets/videos/img_1.png'),
            duration: '00:14',
            timestamp: '08:21',
            date: '08/08',
            title: 'Front Porch'
        },
        {
            id: 9,
            thumbnail: require('@/assets/videos/img_2.png'),
            duration: '00:11',
            timestamp: '07:15',
            date: '08/08',
            title: 'Garden View'
        }
    ]

    // 导航切换 - 使用节流，防止快速点击
    const handleNavChange = useCallback(throttle((index: number) => {
        setCurrentNav(index);
    }, 300), []);

    // 打开日期选择器 - 使用防抖，防止快速点击
    const handleOpenDatePicker = useCallback(debounce(() => {
        setVisible(true);
    }, 200), []);

    // 查看视频详情 - 使用防抖，防止快速点击
    const lookVideoDetail = useCallback(debounce((item: any) => {
        router.push('/camera/VideoDetail');
    }, 300), []);

    // 跳转到下载列表 - 使用防抖，防止快速点击
    const handleGoToDownloading = useCallback(debounce(() => {
        router.push('/camera/Downloading');
    }, 300), []);

    return (
        <>
            <SafeAreaView style={{
                paddingTop: Platform.OS === 'android' ? Constants.statusBarHeight : 0,
                backgroundColor: '#fff'
            }}>
            </SafeAreaView>
            <ScrollView className=" w-full bg-white pl-5 pr-5 pb-5">
                <Box className="flex-1 relative h-[100vh] ">
                    <Box className="flex flex-row items-center justify-between w-100vw h-14 ">
                        <TouchableOpacity onPress={() => router.back()}>
                            <BackIcon></BackIcon>
                        </TouchableOpacity>
                        <View className="flex-row items-center" style={{
                            gap: scaleFont(24),
                        }}>
                            {
                                navList.map((item, index) => {
                                    return (
                                        <TouchableOpacity className="h-full items-center" key={index}
                                                          onPress={() => handleNavChange(index)}>
                                            <Text data-layer=""
                                                  className=" text-center justify-center text-gray-900 text-lg font-bold font-['Roboto']"
                                                  style={{
                                                      ...styles.navTxt,
                                                      color: index === currentNav ? '#121A26' : '#64748B',
                                                      fontWeight: index === currentNav ? '700' : '400',
                                                  }}>
                                                {item.name}
                                            </Text>
                                        </TouchableOpacity>
                                    )
                                })
                            }
                        </View>

                        <Box className="w-6"></Box>
                    </Box>


                    {
                        currentNav == 1 ?
                            <View className="w-full items-center justify-center" style={{
                                marginTop: scaleFont(16),
                            }}>
                                <TouchableOpacity
                                    onPress={handleGoToDownloading}
                                    className="w-[100%] bg-gray-50 rounded-[20px] flex-row items-center justify-between"
                                    style={{
                                        padding: scaleFont(16),
                                        height: scaleFont(80)
                                    }}>
                                    <View>
                                        <Text
                                            className="justify-center text-gray-900  font-bold font-['Roboto']  "
                                            style={{
                                                fontSize: scaleFont(15)
                                            }}>Download
                                            list
                                        </Text>
                                        <Text
                                            className="justify-center text-slate-500  font-normal font-['Roboto']"
                                            style={{
                                                fontSize: scaleFont(12)
                                            }}>Nothing
                                            here yet
                                        </Text>
                                    </View>
                                    <View style={{
                                        width: scaleFont(16),
                                        height: scaleFont(16)
                                    }}>
                                        <SvgXml xml='<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M5.9668 2.7193L10.3135 7.06596C10.8268 7.5793 10.8268 8.4193 10.3135 8.93263L5.9668 13.2793" stroke="#64748B" stroke-width="1.6" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>' width="100%" height="100%"/>
                                    </View>
                                </TouchableOpacity>
                            </View> : null
                    }

                    {
                        currentNav == 2 ? (<>

                            <View className="items-center justify-center">
                                <View style={{
                                    width: scaleFont(122),
                                    height: scaleFont(103),
                                    marginTop: scaleFont(20)
                                }}>
                                    <SdCardImg/>
                                </View>
                            </View>
                            <Text className="font-bold text-center" style={{
                                fontSize: scaleFont(12),
                                marginTop: scaleFont(4)
                            }}>
                                No memory card available, please insert or buy one
                            </Text>
                            <Text className="font-bold " style={{
                                marginTop: scaleFont(14),
                                fontSize: scaleFont(12),
                            }}>
                                Purchase tips
                            </Text>
                            <Text style={{
                                fontSize: scaleFont(12),
                                lineHeight: scaleFont(20),
                                marginTop: scaleFont(12),

                            }}>
                                Please use a high-speed memory card if possible. It is recommended to select a card that
                                is
                                Class 10. U1 or U3 This camera can support memory cards up to 256 GB The memory card
                                with
                                more than 32 GB needs to be formatted to FAT32 format in the camera's storag emanagement
                            </Text>
                            <Text className="font-bold " style={{
                                marginTop: scaleFont(14),
                                fontSize: scaleFont(12),
                            }}>
                                Video storage duration
                            </Text>

                            <View className="w-full" style={{
                                marginTop: scaleFont(12),
                            }}>
                                <TableImg width={scaleFont(334)} height={scaleFont(306)}></TableImg>
                            </View>

                        </>) : (
                            <>
                                <View className="w-full items-center flex-row justify-between" style={{
                                    paddingTop: scaleFont(16),
                                    paddingBottom: scaleFont(16),
                                }}>
                                    <Text
                                        className="justify-center text-gray-900 font-bold font-['Roboto']  " style={{
                                        fontSize: scaleFont(16)
                                    }}>
                                        {currentNav == 0 ? 'All Videos' : 'Downloaded'}
                                    </Text>

                                    <View className="flex-row items-center" style={{
                                        gap: scaleFont(18)
                                    }}>
                                        <TouchableOpacity onPress={handleOpenDatePicker} style={{
                                            width: scaleFont(34),
                                            height: scaleFont(24)
                                        }}>
                                            <RiliIcon/>
                                        </TouchableOpacity>
                                        <TouchableOpacity  style={{
                                            width: scaleFont(34),
                                            height: scaleFont(24)
                                        }}>
                                            <EditIcon/>
                                        </TouchableOpacity>
                                    </View>
                                </View>

                                <Box>
                                    <Text
                                        className="justify-center text-slate-500 font-bold font-['Roboto']" style={{
                                        marginBottom: scaleFont(16)
                                    }}>08/08 | Today
                                    </Text>

                                    <View className="flex-row flex-wrap w-full" style={{
                                        gap: scaleFont(8)
                                    }}>
                                        {
                                            videoData.map((video, index) => {
                                                return (
                                                    <TouchableOpacity onPress={() => lookVideoDetail(video)}
                                                                      className="min-w-[28%] max-w-[32%]" key={video.id}
                                                                      style={{
                                                                          flex: 1,
                                                                          maxWidth: '33%'
                                                                      }}>
                                                        <View className="w-full " style={{
                                                            height: scaleFont(68),
                                                            borderRadius: scaleFont(10),
                                                            overflow: 'hidden',
                                                        }}>

                                                            <Image className="w-full h-full"
                                                                   source={video.thumbnail}
                                                                   alt={video.title}></Image>

                                                            <View
                                                                className="absolute bottom-2 left-3 flex-row items-center gap-1">
                                                                <View style={{
                                                                    width: scaleFont(12),
                                                                    height: scaleFont(12)
                                                                }}>
                                                                    <PlayIcon/>
                                                                </View>
                                                                <Text
                                                                    className="  justify-center text-white text-[10px] font-normal font-['Roboto']  ">{video.duration}
                                                                </Text>
                                                            </View>
                                                        </View>
                                                        <Text
                                                            className="justify-center text-slate-500  font-normal font-['Roboto'] mt-1"
                                                            style={{
                                                                fontSize: scaleFont(12)
                                                            }}>{video.timestamp}
                                                        </Text>
                                                    </TouchableOpacity>
                                                )
                                            })
                                        }
                                    </View>
                                </Box>
                            </>
                        )
                    }

                </Box>

            </ScrollView>
            <DatePickerModal
                visible={visible}
                value={selectedDate}
                onChange={(d) => setSelectedDate(d)}
                onCancel={() => setVisible(false)}
            />
        </>
    );
};

export default VerifyCode;
