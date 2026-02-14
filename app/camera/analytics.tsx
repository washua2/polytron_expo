import React, {useState, useCallback} from 'react';
import {Box} from "@/components/ui/box";
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
} from 'react-native';
import {scaleFont} from "@/styles/common";
import VideoBox from "@/components/common/VideoBox";
import AnalyticsIcon1a from "@/assets/images/analytics/1a";
import AnalyticsIcon2 from "@/assets/images/analytics/2";
import AnalyticsIcon3 from "@/assets/images/analytics/3";
import CardIcon1 from "@/assets/images/analytics/cardIcon1";
import CardIcon2 from "@/assets/images/analytics/cardIcon2";
import CustomNavBar from "@/components/common/NavBar";
import {debounce, throttle} from "@/utils/debounceThrottle";
import {useLocalSearchParams} from "expo-router";

export default function PageView() {
    const params = useLocalSearchParams();
    const {streamUrl} = params;
    const [dataList, setDataList] = useState([
        {
            id: 1,
            name: 'Geo Fencing (Smart Zones)',
            isEnabled: true,
        },
        {
            id: 2,
            name: 'People Counting / Tracking',
            isEnabled: false,
        },
        {
            id: 3,
            name: 'Mask Detection',
            isEnabled: false,
        },
        {
            id: 4,
            name: 'Object Detection (Car, Animal, P...',
            isEnabled: false,
        },
        {
            id: 5,
            name: 'Video Motion Detection',
            isEnabled: false,
        },
        {
            id: 6,
            name: 'Geo Fencing (Smart Zones)',
            isEnabled: false,
        },    {
            id: 7,
            name: 'People Counting / Tracking',
            isEnabled: false,
        },  {
            id: 8,
            name: 'Mask Detection',
            isEnabled: false,
        },
    ]);

    // 使用 useCallback 和 debounce 优化 setIsEnabled 函数
    const setIsEnabled = useCallback(
        debounce((id: number) => {
            setDataList((prev) => prev.map((item) =>
                item.id === id ? { ...item, isEnabled: !item.isEnabled } : item
            ));
        }, 300), // 300ms 防抖延迟
        []
    );


    return (
        <>
            <CustomNavBar
                centerConfig={{
                    type: 'title',
                    title: 'Analytics',
                }}
                backgroundColor="#fff"
                titleStyle={{ color: '#000' }}

                leftConfig={ {
                    show: true
                }}
                showBorder={false}
                borderColor="#374151"
            />
            <ScrollView className="h-full w-full bg-white " showsVerticalScrollIndicator={false}
                        showsHorizontalScrollIndicator={false}>
                <Box className="relative pb-8">
                    <VideoBox
                        streamUrl={streamUrl}
                    />


                    <View style={{
                        paddingLeft: scaleFont(20),
                        paddingRight: scaleFont(20),
                    }}>
                        <View className="flex-row items-center justify-start" style={{
                            marginTop: scaleFont(12),
                            gap: scaleFont(16),
                        }}>
                            <TouchableOpacity 
                                style={{
                                    width: scaleFont(32),
                                    height: scaleFont(32),
                                }}
                                onPress={throttle(() => {
                                    console.log('Analytics Icon 1a clicked');
                                    // 在这里添加点击处理逻辑
                                }, 1000)} // 1秒节流
                            >
                                <AnalyticsIcon1a/>
                            </TouchableOpacity>
                            <TouchableOpacity 
                                style={{
                                    width: scaleFont(32),
                                    height: scaleFont(32),
                                }}
                                onPress={throttle(() => {
                                    console.log('Analytics Icon 2 clicked');
                                    // 在这里添加点击处理逻辑
                                }, 1000)} // 1秒节流
                            >
                                <AnalyticsIcon2/>
                            </TouchableOpacity>
                            <TouchableOpacity 
                                style={{
                                    width: scaleFont(32),
                                    height: scaleFont(32),
                                }}
                                onPress={throttle(() => {
                                    console.log('Analytics Icon 3 clicked');
                                    // 在这里添加点击处理逻辑
                                }, 1000)} // 1秒节流
                            >
                                <AnalyticsIcon3/>
                            </TouchableOpacity>
                        </View>

                        <Text className="font-bold" style={{
                            fontSize: scaleFont(18),
                            marginTop: scaleFont(30)
                        }}>
                            Detection Library (10)
                        </Text>

                        <View style={{
                            marginTop: scaleFont(20)
                        }}>

                            {
                                dataList.map((item, index) => (
                                    <CardView item={item} index={index} key={item.id} onSetIsEnabled={setIsEnabled}/>
                                ))
                            }
                        </View>
                    </View>


                </Box>
            </ScrollView>
        </>

    );
};


const styles = StyleSheet.create({
    headerTitle: {
        fontSize: scaleFont(18),
        color: '#121A26'
    },
});

function CardView({item, index, onSetIsEnabled}: {
    item: any,
    index: number,
    onSetIsEnabled: Function
}) {


    return (
        <View
            key={index}
            className="bg-gray-50 rounded-[20px] flex-row justify-between items-center "
            style={{
                marginBottom: scaleFont(12),
                height: scaleFont(60),
                backgroundColor: '#f9fafb',
                paddingLeft: scaleFont(16),
                paddingRight: scaleFont(16),
            }}>

            <View className="flex-row items-center justify-between w-full " style={{
                gap: scaleFont(16),
            }}>
                <View className="flex-row items-center  overflow-hidden " style={{
                    width: index == 0 || index == 1 ? '88%' : '100%'
                }}>
                    <TouchableOpacity className="  relative justify-center rounded-full"
                                      style={{
                                          width: scaleFont(11, 4),
                                          height: scaleFont(24),
                                          backgroundColor: item.isEnabled ? '#2563eb' : '#e2e8f0',
                                          paddingTop: scaleFont(4),
                                          paddingBottom: scaleFont(4),
                                          paddingLeft:scaleFont(3),
                                          paddingRight:scaleFont(3),
                                          alignItems: item.isEnabled ? 'flex-end' : 'flex-start',
                                          marginRight: scaleFont(16)
                                      }}
                                      onPress={() => onSetIsEnabled(item.id)}>
                        <View className="w-5 h-5 bg-white rounded-[40px]" style={{
                            width: scaleFont(20),
                            height: scaleFont(20)
                        }}></View>
                    </TouchableOpacity>
                    <Text
                        className=" font-['Roboto'] " numberOfLines={1}
                        style={{
                            width: '77%',
                            fontSize: scaleFont(16),
                            fontWeight: '400',
                            color: '#121A26'
                        }}>{item.name}
                    </Text>
                </View>
                {
                    index == 0 || index == 1 ? <View style={{
                        width: scaleFont(24),
                        height: scaleFont(24)
                    }}>
                        {index == 0 ? <CardIcon1/> : <CardIcon2/>}
                    </View> : null
                }

            </View>


        </View>
    )

};
