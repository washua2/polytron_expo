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
import {scaleFont} from "@/styles/common";
import {back} from "@/utils";
import {Input, InputField, InputSlot} from "@/components/ui/input";
import SearchIcon from "@/assets/icons/SearchIcon";
import FilterIcon from "@/assets/icons/FilterIcon";
import DefAvatar from "@/assets/images/members/DefAvatar";
import CustomNavBar from "@/components/common/NavBar";
import {debounce, throttle} from "@/utils/debounceThrottle";

export default function PageView() {
    const [searchText, setSearchText] = useState('');

    // 使用防抖优化确认按钮点击
    const handleConfirm = useCallback(debounce(() => {
        router.replace('/auth/login');
    }, 200), []);

    // 使用防抖优化搜索处理
    const debouncedSearch = useCallback(debounce((searchValue: string) => {
        // 处理搜索逻辑
        console.log('搜索内容:', searchValue);
        // 可以在这里添加实际的搜索功能
    }, 500), []);

    const handleSearch = useCallback(() => {
        debouncedSearch(searchText);
    }, [searchText, debouncedSearch]);

    // 使用防抖优化搜索文本变化
    const handleSearchTextChange = useCallback((text: string) => {
        setSearchText(text);
        if (text.trim()) {
            debouncedSearch(text);
        }
    }, [debouncedSearch]);

    return (
        <View className="w-full h-full">
            <CustomNavBar
                centerConfig={{
                    type: 'title',
                    title: 'Invite Members',
                }}
                backgroundColor="#fff"
                titleStyle={{ color: '#000' }}

                leftConfig={ {
                    show: true
                }}
                showBorder={false}
                borderColor="#374151"
            />
            <ScrollView className="relative h-full w-full bg-white pb-5 pl-6 pr-6 " showsVerticalScrollIndicator={false}
                        showsHorizontalScrollIndicator={false}>
                <View className="relative  ">
                    <Input
                        className="rounded-[36px] mt-6"
                        variant="outline"
                        size="md"
                        isDisabled={false}
                        isInvalid={false}
                        isReadOnly={false}
                        style={{
                            height: scaleFont(56),
                            borderColor: '#F3F4F6',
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
                            className="text-slate-400 text-sm font-normal font-['Roboto']"
                            placeholderClassName='text-slate-400'
                            placeholder="tanya.hill@example.com"
                            value={searchText}
                            style={{
                                fontSize: scaleFont(16)
                            }}
                            onChangeText={handleSearchTextChange}
                            onSubmitEditing={handleSearch}
                        />
                    </Input>

                    <Text
                        className="justify-start text-gray-900 text-lg font-bold font-['Roboto'] leading-relaxed tracking-tight"
                        style={{
                            marginTop: scaleFont(24)
                        }}>The
                        Invited Person
                    </Text>

                    <View style={{
                        paddingTop: scaleFont(16)
                    }}>

                        <View className="flex-row items-center justify-between" style={{
                            marginBottom: scaleFont(30)
                        }}>
                            <View className="flex-row items-center " style={{
                                gap: scaleFont(16)
                            }}>
                                <View style={{
                                    width: scaleFont(32),
                                    height: scaleFont(32)
                                }}>
                                    <DefAvatar></DefAvatar>
                                </View>
                                <Text
                                    className="justify-start text-gray-900 text-base font-semibold font-['Roboto'] leading-normal tracking-tight" style={{fontSize: scaleFont(16),fontWeight: '600'}}>Xiaman
                                </Text>
                            </View>

                            <Text
                                className="text-right justify-center text-slate-500 text-xs font-medium font-['Roboto']  tracking-tight" style={{fontSize: scaleFont(12)}}>Creator
                            </Text>
                        </View>
                        <View className="flex-row items-center justify-between">
                            <View className="flex-row items-center " style={{
                                gap: scaleFont(16)
                            }}>
                                <View style={{
                                    width: scaleFont(32),
                                    height: scaleFont(32)
                                }}>
                                    <DefAvatar></DefAvatar>
                                </View>
                                <Text
                                    className="justify-start text-gray-900 text-base font-medium font-['Roboto'] leading-normal tracking-tight" style={{fontSize: scaleFont(16)}}>
                                    tanya.hill@example.com
                                </Text>
                            </View>

                            <Text
                                className="text-right justify-center text-slate-500 text-xs font-normal font-['Roboto']  tracking-tight" style={{fontSize: scaleFont(12)}}>
                                Administrator
                            </Text>
                        </View>
                    </View>
                </View>


            </ScrollView>
            <View className="absolute bottom-6 left-0 w-full items-center justify-center ">
                <View
                    className="w-[90%] h-14 p-2  rounded-[32px] inline-flex justify-center items-center gap-2.5 "
                    style={{
                        marginTop: scaleFont(50),
                        backgroundColor: "#121a26"
                    }}>
                    <Text
                        className="text-center justify-start text-white text-base font-bold font-['Roboto'] leading-snug">
                        Invite
                    </Text>
                </View>
            </View>
        </View>
    );
};


const styles = StyleSheet.create({
    headerTitle: {
        fontSize: scaleFont(18),
        color: '#121A26'
    },
});