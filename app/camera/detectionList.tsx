import React, {useState, useCallback} from 'react';
import {Box} from "@/components/ui/box";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ScrollView, Platform, Alert,
} from 'react-native';
import {Image} from "@/components/ui/image";
import {Button} from "@/components/ui/button";
import {router} from "expo-router";
import BackIcon from "@/assets/icons/BackIcon";
import ResultIcon from "@/assets/icons/ResultIcon";
import {scaleFont} from "@/styles/common";
import StatusIcon1 from "@/assets/images/status/1";
import StatusIcon2 from "@/assets/images/status/2";
import StatusIcon3 from "@/assets/images/status/3";
import StatusIcon4 from "@/assets/images/status/4";
import StatusIcon5 from "@/assets/images/status/5";
import CustomNavBar from "@/components/common/NavBar";
import {Bell} from "lucide-react-native";
import XSwitch from "@/components/common/XSwitch";
import {debounce, throttle} from "@/utils/debounceThrottle";

function CardView({item, index, onSetIsEnabled, isUpdating}: {
    item: any,
    index: number,
    onSetIsEnabled: Function,
    isUpdating: boolean
}) {

    const statusIcons: any = {
        0: <StatusIcon1/>,
        1: <StatusIcon2/>,
        2: <StatusIcon3/>,
        3: <StatusIcon4/>,
        4: <StatusIcon5/>,
    }

    return (
        <View
            key={index}
            className=" rounded-[20px] flex-row justify-between items-center  "
            style={{
                marginBottom: scaleFont(12),
                height: scaleFont(80),
                backgroundColor: '#f9fafb',
                paddingLeft: scaleFont(16),
                paddingRight: scaleFont(16),
            }}>

            <View className="flex-row items-center" style={{
                gap: scaleFont(14)
            }}>
                <View style={{
                    width: scaleFont(32),
                    height: scaleFont(32),
                    backgroundColor: '#f9fafb',
                    borderRadius: '50%'
                }}>

                    {statusIcons[index]}
                </View>
                <View>
                    <Text
                        className="justify-center text-gray-900 font-medium font-['Roboto']  " style={{
                        fontSize: scaleFont(16)
                    }}>Fall
                        Detection
                    </Text>
                    <Text
                        className="justify-center text-slate-500 font-normal font-['Roboto']  " style={{
                        fontSize: scaleFont(12)
                    }}>Real-time
                        recording of falls
                    </Text>
                </View>
            </View>

            <View>
                <XSwitch 
                    value={item.isEnabled} 
                    onChange={() => onSetIsEnabled(index)}
                    disabled={isUpdating}
                />
            </View>
        </View>
    )

};

const VerifyCode = () => {
    // 添加加载状态管理
    const [isUpdating, setIsUpdating] = useState<boolean>(false);

    // 确认按钮点击
    const handleConfirm = () => {
        router.replace('/auth/login');
    };
    const [dataList, setDataList] = useState([
        {
            id: 1,
            name: 'Fall Detection',
            description: 'Real-time recording of falls',
            isEnabled: true,
        },
        {
            id: 2,
            name: 'Fall Detection',
            description: 'Real-time recording of falls',
            isEnabled: false,
        },
        {
            id: 3,
            name: 'Fall Detection',
            description: 'Real-time recording of falls',
            isEnabled: false,
        },
        {
            id: 4,
            name: 'Fall Detection',
            description: 'Real-time recording of falls',
            isEnabled: false,
        },
    ]);

    // 原始的状态更新函数
    const updateIsEnabled = useCallback(async (index: number) => {
        console.log('更新状态:', index);
        setIsUpdating(true);
        
        try {
            // 模拟API调用延迟
            await new Promise(resolve => setTimeout(resolve, 100));
            
            setDataList(prevDataList => {
                const newDataList = [...prevDataList];
                newDataList[index].isEnabled = !newDataList[index].isEnabled;
                return newDataList;
            });
        } catch (error) {
            console.error('状态更新失败:', error);
        } finally {
            setIsUpdating(false);
        }
    }, []);

    // 使用防抖处理开关切换，防止用户快速点击
    const setIsEnabled = useCallback(
        debounce((index: number) => {
            if (!isUpdating) {
                updateIsEnabled(index);
            }
        }, 200), // 200ms 防抖延迟
        [updateIsEnabled, isUpdating]
    );

    return (
        <>
            <CustomNavBar
                centerConfig={{
                    type: 'title',
                    title: 'Detection List',
                }}
                backgroundColor="#fff"
                titleStyle={{ color: '#000' }}

                leftConfig={ {
                    show: true
                }}
                showBorder={false}
                borderColor="#374151"
            />
            <ScrollView className=" h-full w-full bg-white pl-6 pr-6 pb-5">
                <View className=" relative " style={{
                }}>

                    {
                        dataList.map((item, index) => (
                            <CardView 
                                item={item} 
                                index={index} 
                                key={index} 
                                onSetIsEnabled={setIsEnabled}
                                isUpdating={isUpdating}
                            />
                        ))
                    }
                </View>

            </ScrollView>
        </>
    );
};

export default VerifyCode;

