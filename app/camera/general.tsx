import React, {useState, useCallback} from 'react';
import {Box} from "@/components/ui/box";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ScrollView, Platform,
} from 'react-native';
import {Image} from "@/components/ui/image";
import {router, useLocalSearchParams} from "expo-router";
import {scaleFont} from "@/styles/common";
import VideoBox from "@/components/common/VideoBox";
import GeneralIcon1a from "@/assets/images/general/1a";
import GeneralIcon2 from "@/assets/images/general/2";
import GeneralIcon3 from "@/assets/images/general/3";
import GeneralIcon4 from "@/assets/images/general/4";
import GeneralIcon5 from "@/assets/images/general/5";
import WdrIcon from "@/assets/images/general/wdrIcon";
import {Slider, SliderFilledTrack, SliderThumb, SliderTrack} from "@/components/ui/slider";
import CustomNavBar from "@/components/common/NavBar";
import XSwitch from "@/components/common/XSwitch";
import {debounce, throttle} from "@/utils/debounceThrottle";


const VerifyCode = () => {
    const [isEnabled, setIsEnabled] = useState(false);
    const [saturationValue, setSaturationValue] = useState(30);
    const [isLoading, setIsLoading] = useState(false);
    const params = useLocalSearchParams();
    const {streamUrl} = params;

    const handleList = [
        {
            name: 'Brightness',
            icon: <GeneralIcon1a/>,
            icon_a: <GeneralIcon1a/>,
        },
        {
            name: 'Saturation',
            icon: <GeneralIcon2/>,
            icon_a: <GeneralIcon1a/>,
        },
        {
            name: 'Contrast',
            icon: <GeneralIcon3/>,
            icon_a: <GeneralIcon1a/>,
        },
        {
            name: 'White Balance',
            icon: <GeneralIcon4/>,
            icon_a: <GeneralIcon1a/>,
        },
        {
            name: 'Sharpness',
            icon: <GeneralIcon5/>,
            icon_a: <GeneralIcon1a/>,
        },
    ]

    // 防抖处理WDR开关切换
    const handleWdrToggle = useCallback(
        debounce((value: boolean) => {
            console.log('WDR设置已更新:', value);
            // 这里可以添加API调用或其他业务逻辑
            setIsEnabled(value);
        }, 300),
        []
    );

    // 节流处理滑块值变化
    const handleSaturationChange = useCallback(
        throttle((value: number) => {
            console.log('饱和度值已更新:', value);
            setSaturationValue(value);
            // 这里可以添加实时预览或其他业务逻辑
        }, 100),
        []
    );

    // 防抖处理取消按钮
    const handleCancel = useCallback(
        debounce(() => {
            console.log('取消操作');
            // 重置所有设置到初始状态
            setIsEnabled(false);
            setSaturationValue(30);
        }, 200),
        []
    );

    // 防抖处理应用更改按钮
    const handleApplyChanges = useCallback(
        debounce(() => {
            if (isLoading) return;
            
            setIsLoading(true);
            console.log('应用更改:', {
                wdr: isEnabled,
                saturation: saturationValue
            });
            
            // 模拟API调用
            setTimeout(() => {
                setIsLoading(false);
                console.log('设置已保存');
                // 这里可以添加成功提示或导航逻辑
            }, 1000);
        }, 500),
        [isEnabled, saturationValue, isLoading]
    );

    return (

        <View className="h-full w-full bg-white">
            <CustomNavBar
                centerConfig={{
                    type: 'title',
                    title: 'Image Settings',
                }}
                backgroundColor="#fff"
                titleStyle={{ color: '#000' }}

                leftConfig={ {
                    show: true
                }}
                showBorder={false}
                borderColor="#374151"
            />
            <ScrollView className="h-full w-full bg-white  relative" showsVerticalScrollIndicator={false}
                        showsHorizontalScrollIndicator={false}>
                <Box className=" relative " style={{
                    marginBottom: scaleFont(120)
                }}>

                    <VideoBox
                        streamUrl={streamUrl}
                    />

                    <View className="flex-row items-center justify-between w-full" style={{
                        paddingLeft: scaleFont(20),
                        paddingRight: scaleFont(20),
                        paddingTop: scaleFont(20),
                        paddingBottom: scaleFont(20),
                    }}>

                        <View className="flex-row items-center justify-center">
                            <View style={{
                                width: scaleFont(26),
                                height: scaleFont(26),
                                marginRight: scaleFont(10)
                            }}>
                                <WdrIcon/>
                            </View>
                            <Text
                                className="justify-center text-base font-bold font-['Roboto'] leading-normal">WDR
                            </Text>
                        </View>
                        <XSwitch value={isEnabled} onChange={handleWdrToggle} />

                    </View>


                    <View className="flex-row w-full flex-wrap">

                        {
                            handleList.map((item, index) => (
                                <TouchableOpacity className="items-center justify-center" key={index} style={{
                                    width: '33.3%',
                                    padding: scaleFont(15),
                                }}>
                                    <View style={{
                                        width: scaleFont(48),
                                        height: scaleFont(48),
                                        marginBottom: scaleFont(8)
                                    }}>

                                        {item.icon}
                                    </View>
                                    <Text
                                        className="justify-start text-gray-900  font-normal font-['Roboto']"
                                        style={{
                                            fontSize: scaleFont(12)
                                        }}>
                                        {item.name}
                                    </Text>

                                </TouchableOpacity>

                            ))
                        }
                    </View>

                    <View className="flex-row items-center justify-between w-full" style={{
                        paddingLeft: scaleFont(20),
                        paddingRight: scaleFont(20),
                        paddingTop: scaleFont(20),
                        paddingBottom: scaleFont(20),
                    }}>
                        <Text
                            className="justify-start text-gray-900  font-normal font-['Roboto'] " style={{
                            fontSize: scaleFont(13),
                        }}>Saturation
                        </Text>
                        <Text
                            className="text-right justify-start text-gray-900  font-normal font-['Roboto'] " style={{
                            fontSize: scaleFont(13),
                        }}>{saturationValue}%
                        </Text>
                    </View>

                    <View style={{
                        paddingLeft: scaleFont(20),
                        paddingRight: scaleFont(20),
                    }}>
                        <Slider
                            value={saturationValue}
                            onChange={handleSaturationChange}
                            size="md"
                            orientation="horizontal"
                            isDisabled={false}
                            isReversed={false}
                            className="w-[100%]  left-0 right-0"
                            sliderTrackHeight={scaleFont(6)}
                            minValue={0}
                            maxValue={100}
                        >
                            <SliderTrack style={{
                                backgroundColor: '#EFF2F7'
                            }}>
                                <SliderFilledTrack style={{
                                    backgroundColor: '#1e68fe'
                                }}/>
                            </SliderTrack>
                            <SliderThumb style={{
                                backgroundColor: '#1e68fe',
                            }}/>
                        </Slider>
                    </View>



                </Box>

            </ScrollView>

            <View className="absolute left-0 w-full bottom-6 flex-row items-center justify-center" style={{
                gap: scaleFont(26),
                marginBottom:scaleFont(24)
            }}>
                <TouchableOpacity
                    className="  relative bg-slate-100 rounded-[48px] items-center justify-center"
                    style={[styles.bottomBtn]}
                    onPress={handleCancel}
                    disabled={isLoading}
                >
                    <Text
                        className="text-center justify-center text-gray-900 text-base font-medium font-['Roboto'] "
                        style={{fontSize: scaleFont(16),color:'#121A26'}}
                    >Cancel
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity
                    className="  relative bg-gray-900 rounded-[48px] items-center justify-center"
                    style={[styles.bottomBtn, isLoading && { opacity: 0.6 }]}
                    onPress={handleApplyChanges}
                    disabled={isLoading}
                >
                    <Text
                        className="text-center justify-center text-white text-base font-medium font-['Roboto'] "
                        style={{fontSize: scaleFont(16)}}
                    >{isLoading ? 'Saving...' : 'Apply Changes'}
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

export default VerifyCode;


const styles = StyleSheet.create({

    bottomBtn: {
        width: scaleFont(36, 4),
        height: scaleFont(11, 4),
    }
})