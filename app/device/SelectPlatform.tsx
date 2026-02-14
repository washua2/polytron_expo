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
import Logo1 from "@/assets/images/temp/logo1";
import Logo2 from "@/assets/images/temp/Logo2";
import CustomNavBar from "@/components/common/NavBar";
import {Bell} from "lucide-react-native";
 

const SelectPlatformView = () => {
    const [searchText, setSearchText] = useState('');
    const [list, setList] = useState([
        {
            title: 'Commonly Used Platforms',
            platforms: [
                { name: 'Mijia', id: 'hikvision' },
                { name: 'Hikvision Connect', id: 'dahua' },
            ]
        },
        {
            title: 'All Platforms',
            platforms: [
                { name: 'Mijia', id: 'hikvision' },
                { name: 'Hikvision Connect', id: 'dahua' },
            ]
        }
    ]);

    // 即时搜索与输入处理（去除防抖）
    const handleSearch = () => {
        // 处理搜索逻辑
        console.log('搜索内容:', searchText);
        // 可以在这里添加实际的搜索功能
    };

    const handleSearchTextChange = (value: string) => {
        setSearchText(value);
    };

    return (
            <Box className="h-full w-full bg-white">
                <CustomNavBar
                    centerConfig={{
                        type: 'title',
                        title: 'Select Platform',
                    }}
                    backgroundColor="#fff"
                    titleStyle={{ color: '#000' }}
                    rightConfig={{
                        show: true,
                        icon: <Bell size={20} color="#ffffff" />,
                        onPress: () => Alert.alert('通知', '深色主题通知'),
                    }}
                    leftConfig={ {
                        show: true
                    }}
                    showBorder={false}
                    borderColor="#374151"
                />
                <View className="pl-6 pr-6">
                <Input
                        className="rounded-[36px] h-14 mt-4"
                        variant="outline"
                        size="md"
                        isDisabled={false}
                        isInvalid={false}
                        isReadOnly={false}
                        style={{
                            height: scaleFont(56),
                            marginBottom: scaleFont(24),
                            borderColor: '#E2E8F0'
                        }}
                    >
                        <InputSlot className="pl-3">
                            <View className="w-6 h-6" style={{
                                width: scaleFont(24),
                                height: scaleFont(24)
                            }}>
                                <SearchIcon></SearchIcon>
                            </View>
                        </InputSlot>
                        <InputField
                            className="text-slate-400 text-sm font-normal font-['Roboto'] "
                            placeholder="Please enter the platform name"
                            style={{
                                fontSize: scaleFont(16)
                            }}
                            value={searchText}
                            onChangeText={handleSearchTextChange}
                            onSubmitEditing={handleSearch}
                        />
                    </Input>
                </View>
                <ScrollView className="h-full w-full pl-6 pr-6" showsVerticalScrollIndicator={false}
                            showsHorizontalScrollIndicator={false}>
           

                    {
                        list.map((category, index) => (
                            <View className="" key={index} style={{
                                marginBottom: scaleFont(26)
                            }}>
                                <View>
                                    <Text data-layer="Commonly Used Platforms"
                                          className=" justify-center text-gray-900 text-sm font-bold font-['Manrope']  "
                                          style={{
                                              fontSize: scaleFont(14)
                                          }}>
                                        {category.title}
                                    </Text>
                                </View>
                                <View className="mt-3" style={{
                                    marginTop: scaleFont(12)
                                }}>
                                    {
                                        category.platforms.map((platform, platformIndex) => (
                                            <TouchableOpacity key={platformIndex} onPress={() => router.push('/device/BrandFilter')}
                                                              style={{
                                                                  padding: scaleFont(16),
                                                                  height: scaleFont(80),
                                                                  marginBottom: scaleFont(12),
                                                                //   backgroundColor: index == 0 && platformIndex == 0 ? '#F9FAFB' : "#fff"
                                                                  backgroundColor:  "#fff"
                                                              }}
                                                              className="CardList h-20 p-4  rounded-2xl   inline-flex justify-between items-center flex-row ">

                                                <View className="flex-row items-center gap-4" style={{
                                                    gap: scaleFont(16)
                                                }}>
                                                    <View className="w-[38px] h-[38px] rounded-full overflow-hidden" style={{
                                                        width: scaleFont(38),
                                                        height: scaleFont(38),
                                                    }}>
                                                        <Logo2/>
                                                    </View>
                                                    <Text
                                                        className=" justify-start text-gray-900 text-sm font-bold font-['Roboto']  "
                                                        style={{
                                                            fontSize: scaleFont(14)
                                                        }}>{platform.name}
                                                    </Text>
                                                </View>

                                                <RightArrow/>
                                            </TouchableOpacity>
                                        ))
                                    }

                                </View>
                            </View>
                        ))
                    }

                </ScrollView>
            </Box>
    );
};

const RightArrow = () => {

    return (
        <View className="w-5 h-5">
            <SvgXml xml='<svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M5.30078 2.13762L8.56078 5.39762C8.94578 5.78262 8.94578 6.41262 8.56078 6.79762L5.30078 10.0576" stroke="#64748B" stroke-width="1.6" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                                            </svg>' width="100%" height="100%"/>
        </View>
    )
}

export default SelectPlatformView;
