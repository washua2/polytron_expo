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
import {scaleFont} from "@/styles/common";
import SelectIcon from "@/assets/images/common/SelectIcon";
import NoSelectIcon from "@/assets/images/common/NoSelectIcon";
import {SvgXml} from "react-native-svg";
import CustomNavBar from "@/components/common/NavBar";
import {debounce, throttle} from "@/utils/debounceThrottle";

export default function PageView() {
    const [selectDeal, setSelectDeal] = useState(false); //
    const [selectTimes, setSelectTimes] = useState<number[]>([]);
    const [selectWeeks, setSelectWeeks] = useState<number[]>([]);

    // 原始选择函数
    const selectTimeOriginal = useCallback((index: number) => {
        setSelectTimes(prevTimes => {
            const i = prevTimes.indexOf(index);
            if (i === -1) {
                return [...prevTimes, index];
            } else {
                return prevTimes.filter(i => i !== index);
            }
        });
    }, []);

    const selectWeekOriginal = useCallback((index: number) => {
        setSelectWeeks(prevWeeks => {
            const i = prevWeeks.indexOf(index);
            if (i === -1) {
                return [...prevWeeks, index];
            } else {
                return prevWeeks.filter(i => i !== index);
            }
        });
    }, []);

    const toggleSelectDealOriginal = useCallback(() => {
        setSelectDeal(prev => !prev);
    }, []);

    // 添加防抖节流处理
    const selectTime = useCallback(
        throttle(selectTimeOriginal, 300), // 300ms节流
        [selectTimeOriginal]
    );

    const selectWeek = useCallback(
        throttle(selectWeekOriginal, 300), // 300ms节流
        [selectWeekOriginal]
    );

    const toggleSelectDeal = useCallback(
        debounce(toggleSelectDealOriginal, 200), // 200ms防抖
        [toggleSelectDealOriginal]
    );
    const times = [
        {time: '00:00'},
        {time: '01:00'},
        {time: '02:00'},
        {time: '03:00'},
        {time: '04:00'},
        {time: '05:00'},
        {time: '06:00'},
        {time: '07:00'},
        {time: '08:00'},
        {time: '09:00'},
        {time: '10:00'},
        {time: '11:00'},
        {time: '12:00'},
        {time: '13:00'},
        {time: '14:00'},
        {time: '15:00'},
        {time: '16:00'},
        {time: '17:00'},
        {time: '18:00'},
        {time: '19:00'},
        {time: '20:00'},
        {time: '21:00'},
        {time: '22:00'},
        {time: '23:00'},
        {time: '24:00'},
    ]

    const weekList = [
        {
            name: "Mon",
        },
        {
            name: "Tue",
        },
        {
            name: "Wed",
        },
        {
            name: "Thu",
        },
        {
            name: "Fri",
        },
        {
            name: "Sat",
        },
        {
            name: "Sun",
        }
    ]

    return (
        <>
            <CustomNavBar
                centerConfig={{
                    type: 'title',
                    title: 'Schedule Recording',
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
                <Box className="relative pb-5" style={{
                    paddingLeft: scaleFont(20),
                    paddingRight: scaleFont(20),
                }}>

                    <View style={{
                        marginTop: scaleFont(16)
                    }}>
                        <Text style={{
                            fontWeight:600,
                            fontSize: scaleFont(18),
                            color: '#121A26'
                        }}>Select a Time</Text>
                        <Text style={{
                            fontSize: scaleFont(12),
                            color: '#64748B',
                            marginTop: scaleFont(4)
                        }}>Click or drag a rectangle to create a schedule</Text>
                    </View>


                    <View className="flex-row flex-wrap w-full " style={{
                        marginTop: scaleFont(24),
                        gap: scaleFont(16)
                    }}>
                        {
                            weekList.map((item, index) => (
                                <TouchableOpacity className="rounded-lg pl-4 pr-4 items-center justify-center" onPress={() => selectWeek(index)} key={index}
                                                  style={{
                                                      backgroundColor: selectWeeks.includes(index)? '#EBF3FF' : "#F2F3F4",
                                                      width: scaleFont(72),
                                                      maxWidth: '21%',
                                                      height: scaleFont(42)
                                                  }}>
                                    <Text className="font-bold" style={{
                                        fontSize: scaleFont(12),
                                        color: selectWeeks.includes(index)? '#0065FD' : '#121A26'
                                    }}>{item.name}</Text>

                                    <View className="absolute" style={{
                                        width: scaleFont(20),
                                        height: scaleFont(14),
                                        bottom: 0,
                                        right: 0,
                                        opacity: selectWeeks.includes(index)? 1 : 0
                                    }}>
                                        <SvgXml xml='<svg width="20" height="14" viewBox="0 0 20 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M0 6C0 2.68629 2.68629 0 6 0H16C18.2091 0 20 1.79086 20 4V8C20 11.3137 17.3137 14 14 14H4C1.79086 14 0 12.2091 0 10V6Z" fill="#0065FD"/>
                                            <path d="M13.3327 4.5L8.74935 9.08333L6.66602 7" stroke="white" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
                                        </svg>' width="100%" height="100%"/>
                                    </View>
                                </TouchableOpacity>
                            ))
                        }
                    </View>
                    <View className="flex-row flex-wrap w-full " style={{
                        marginTop: scaleFont(30),
                        gap: scaleFont(16)
                    }}>
                        {
                            times.map((item, index) => (
                                <TouchableOpacity className="rounded-lg items-center justify-center" onPress={() => selectTime(index)} key={index}
                                                  style={{
                                                      backgroundColor: selectTimes.includes(index)?'#EBF3FF':"#F2F3F4",
                                                      width: scaleFont(72),
                                                      maxWidth: '21%',
                                                      height: scaleFont(30)
                                                  }}>
                                    <Text className="font-bold" style={{
                                        fontSize: scaleFont(12),
                                        color: selectTimes.includes(index)? '#0065FD' : '#121A26'
                                    }}>{item.time}</Text>
                                </TouchableOpacity>
                            ))
                        }
                    </View>

                    <View className="flex-row items-center justify-center" style={{
                        paddingTop: scaleFont(34),
                        paddingBottom: scaleFont(34),
                    }}>
                        <TouchableOpacity onPress={toggleSelectDeal} className="w-5 h-5" style={{
                            width: scaleFont(20),
                            height: scaleFont(20),
                        }}>
                            {selectDeal ? <SelectIcon/> : <NoSelectIcon/>}
                        </TouchableOpacity>
                        <Text className="font-bold" style={{
                            fontSize: scaleFont(16),
                            color: '#121A26',
                            paddingLeft: scaleFont(8)
                        }}>Continuous</Text>
                    </View>
                    <View className="w-full items-center justify-center ">
                        <TouchableOpacity
                            className="w-[90%] h-14 p-2 bg-gray-900 rounded-[32px] inline-flex justify-center items-center gap-2.5">
                            <Text
                                className="text-center justify-start text-white text-base font-bold font-['Roboto'] leading-snug"
                                style={{fontSize: scaleFont(16)}}>
                                Confirm
                            </Text>
                        </TouchableOpacity>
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