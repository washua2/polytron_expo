import React, {useState, useCallback} from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    ScrollView, Alert,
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
import SelectIcon from "@/assets/images/common/SelectIcon";
import NoSelectIcon from "@/assets/images/common/NoSelectIcon";
import CustomNavBar from "@/components/common/NavBar";
import {Bell} from "lucide-react-native";
import {debounce, throttle} from '@/utils/debounceThrottle';
import Img1 from "@/assets/CameraImgs/Img1.svg";
import Img2 from "@/assets/CameraImgs/Img2.svg";
import Img3 from "@/assets/CameraImgs/Img3.svg";

// 设备品牌数据
const deviceBrands = [
    {
        id: 1, name: 'POLYTRON RAIDEN', model: 'PR-1000', status: 'Online',
        img: <Img1/>
    },
    {
        id: 2, name: 'POLYTRON RAIDEN', model: 'PR-2000', status: 'Offline',
        img: <Img2/>
    },
    {
        id: 3, name: 'POLYTRON RAIDEN', model: 'PR-3000', status: 'Online',
        img: <Img3/>
    }

];

// 品牌筛选选项数据
const brandFilterOptions = [
    {id: 1, name: 'Mijia', isSelected: true},
    {id: 2, name: 'Hikvision Connect', isSelected: false},
];

const SelectPlatformView = () => {
    const [searchText, setSearchText] = useState('');
    const [showDrawer, setShowDrawer] = useState(false);
    const [filter, setFilter] = useState('');
    const [selectedBrands, setSelectedBrands] = useState(brandFilterOptions);

    // 防抖的确认处理函数
    const debouncedHandleConfirm = useCallback(
        debounce(() => {
            // 获取选中的品牌名称
            const selectedBrandNames = selectedBrands
                .filter(brand => brand.isSelected)
                .map(brand => brand.name);
            
            // 更新筛选状态
            setFilter(selectedBrandNames.length > 0 ? selectedBrandNames.join(', ') : '');
            setShowDrawer(false);
        }, 300),
        [selectedBrands]
    );

    const handleConfirm = () => {
        debouncedHandleConfirm();
    };

    // 防抖的重置处理函数
    const debouncedHandleReset = useCallback(
        debounce(() => {
            // 重置所有品牌选择状态
            setSelectedBrands(prevBrands => 
                prevBrands.map(brand => ({ ...brand, isSelected: false }))
            );
            setFilter('');
            setShowDrawer(false);
        }, 300),
        []
    );

    const handleReset = () => {
        debouncedHandleReset();
    };

    // 切换品牌选择状态
    const toggleBrandSelection = (brandId: number) => {
        setSelectedBrands(prevBrands => 
            prevBrands.map(brand => 
                brand.id === brandId 
                    ? { ...brand, isSelected: !brand.isSelected }
                    : brand
            )
        );
    };

    return (
        <>
            <CustomNavBar
                centerConfig={{
                    type: 'title',
                    title: 'Camera',
                }}
                backgroundColor="#fff"
                titleStyle={{color: '#000'}}

                leftConfig={{
                    show: true
                }}
                showBorder={false}
                borderColor="#374151"
            />
            <ScrollView className="h-full w-full bg-white pl-6 pr-6">


                <View className="mt-4" style={{
                    marginTop: scaleFont(16)
                }}>
                    <TouchableOpacity
                        onPress={() => setShowDrawer(true)}
                        className="w-32 h-11 relative bg-zinc-100 rounded-[48px]   items-center justify-center"
                        style={{
                            backgroundColor: filter ? '#ebf3ff' : '#f2f3f4',
                            width: scaleFont(32, 4),
                            height: scaleFont(44)
                        }}>
                        <Text
                            className=" justify-center text-gray-900 text-base font-bold font-['Roboto'] " style={{
                            color: filter ? '#0065fd' : '#121a26',
                            fontSize: scaleFont(16)
                        }}> Brand Filter
                        </Text>
                    </TouchableOpacity>

                    <View className="mt-6" style={{
                        marginTop: scaleFont(24),
                        paddingBottom: scaleFont(40)
                    }}>
                        {
                            deviceBrands.map((device, index) => (
                                <TouchableOpacity onPress={() => router.push({
                                    pathname: '/camera/addCamera',
                                    params: {
                                        id: device.id
                                    }
                                })}
                                                  key={device.id}
                                                  className="  bg-white rounded-[20px]  flex-row items-center gap-5 overflow-hidden"
                                                  style={{
                                                      backgroundColor: index === 0 ? '#F9FAFB' : 'white',
                                                      boxShadow: index === 0 ? '0px 4px 24px 0px rgba(198,203,220,0.20)' : 'none',
                                                      padding: scaleFont(20),
                                                      gap: scaleFont(20),
                                                      marginBottom: scaleFont(12)
                                                  }}>
                                    <View className='items-center justify-center' style={{
                                        width: scaleFont(26),
                                        height: scaleFont(32),
                                    }}>
                                        {
                                            device.img
                                        }
                                    </View>
                                    <View className="flex-1">
                                        <Text
                                            className="justify-center text-gray-900 text-base font-medium font-['Roboto']"
                                            style={{
                                                fontSize: scaleFont(14)
                                            }}>
                                            {device.name}
                                        </Text>
                                    </View>
                                </TouchableOpacity>
                            ))
                        }

                    </View>
                </View>

            </ScrollView>
            <Drawer
                isOpen={showDrawer}
                size="none"
                anchor="bottom"
                isKeyboardDismissable={true}
                onClose={() => {
                    setShowDrawer(false);
                }}
            >
                <DrawerBackdrop className=""/>
                <DrawerContent className="rounded-t-lg pt-0 " style={{
                    borderTopLeftRadius: 24,
                    borderTopRightRadius: 24,
                }}>
                    <DrawerBody className="px-3  bg-white pt-0">
                        <View className="items-center justify-center">
                            <Box data-layer="Divider" className="Divider w-10 h-1.5 bg-gray-200 rounded-full "></Box>

                            <Text
                                className="text-center justify-center text-gray-900 text-base  font-['Roboto'] font-bold mt-5"
                                style={{
                                    fontSize: scaleFont(16)
                                }}>Brand Filter
                            </Text>

                            <View className="w-full mt-5 " style={{
                                marginTop: scaleFont(24)
                            }}>
                                {
                                    selectedBrands.map((option, index) => (
                                        <TouchableOpacity
                                            key={option.id}
                                            onPress={() => toggleBrandSelection(option.id)}
                                            className="flex-row items-center justify-between" style={{
                                            backgroundColor: option.isSelected ? '#F9FAFB' : '#fff',
                                            height: scaleFont(50),
                                            padding: scaleFont(16),
                                            borderRadius: scaleFont(12)
                                        }}>
                                            <Text
                                                className="justify-start text-gray-900 text-sm font-bold font-['Roboto'] "
                                                style={{
                                                    fontSize: scaleFont(14)
                                                }}>{option.name}
                                            </Text>

                                            <View className="w-5 h-5">
                                                {option.isSelected ? <SelectIcon/> : <NoSelectIcon/>}
                                            </View>
                                        </TouchableOpacity>
                                    ))
                                }
                            </View>

                            <View className="flex w-full flex-row items-center justify-between gap-2 mt-8 ">
                                <TouchableOpacity onPress={handleReset}
                                                  className="w-36 h-11 relative bg-slate-100 rounded-[48px]  items-center justify-center"
                                                  style={{
                                                      width: scaleFont(36, 4),
                                                      height: scaleFont(11, 4)
                                                  }}>
                                    <Text
                                        className="justify-center text-gray-900 text-base font-bold font-['Roboto'] "
                                        style={{
                                            fontSize: scaleFont(16)
                                        }}>Reset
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
                                        className="text-center justify-center text-base-primary-foreground text-white font-bold font-['Roboto'] "
                                        style={{
                                            fontSize: scaleFont(16)
                                        }}>Confirm
                                    </Text>
                                </TouchableOpacity>
                            </View>

                        </View>

                    </DrawerBody>
                    <DrawerFooter>

                    </DrawerFooter>
                </DrawerContent>
            </Drawer>
        </>
    );
};

export default SelectPlatformView;
