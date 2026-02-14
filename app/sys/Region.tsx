import React, { useState, useCallback } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    ScrollView,
    StyleSheet,
} from "react-native";
import { router } from "expo-router";
import { Input, InputField, InputSlot } from "@/components/ui/input";
import SearchIcon from "@/assets/icons/SearchIcon";
import { Box } from "@/components/ui/box";
import { scaleFont } from "@/styles/common";
import {
    Drawer,
    DrawerBackdrop,
    DrawerBody,
    DrawerContent,
    DrawerFooter,
} from "@/components/ui/drawer";
import { back } from "@/utils";
import SelectIcon from "@/assets/images/common/SelectIcon";
import NoSelectIcon from "@/assets/images/common/NoSelectIcon";
import CustomNavBar from "@/components/common/NavBar";
import { debounce, throttle } from "@/utils/debounceThrottle";

const MemberManagement = () => {
    const [searchText, setSearchText] = useState("");
    const [showDrawer, setShowDrawer] = useState(false);
    const [selectIndex, setSelectIndex] = useState(-1);

    // 防抖处理搜索输入
    const debouncedSearch = useCallback(
        debounce((text: string) => {
            console.log('搜索地区:', text);
            // 这里可以添加实际的搜索逻辑
        }, 300),
        []
    );

    // 节流处理地区选择
    const throttledRegionSelect = useCallback(
        throttle((index: number) => {
            setSelectIndex(index);
            setShowDrawer(true);
        }, 300),
        []
    );

    const [list, setList] = useState([
        {
            name: 'Chinese Mainland (Current)',
            select: true
        },
        {
            name: 'Christmas Lsland',
            select: false
        },
        {
            name: 'Cocos (Keeling) Lslands',
            select: false
        },
        {
            name: 'Colombia',
            select: false
        },
        {
            name: 'Cook Lslands',
            select: false
        },
        {
            name: 'Costa Rica',
            select: false
        },
        {
            name: "CÃte D'lvoire",
            select: false
        },
        {
            name: "Croatia",
            select: false
        },

    ])
    const handleSearch = (text: any) => {
        setSearchText(text);
        debouncedSearch(text);
    }
    const handleSelectDeal = (i: number) => {
        throttledRegionSelect(i);
    }
    const handleCancel = () => {
        setShowDrawer(false)
    }
    const handleConfirm = () => {
        setList(list.map((item, index) => {
            if (index === selectIndex) {
                return {
                    ...item,
                    select: !item.select
                }
            }
            return item
        }))
        setShowDrawer(false)
    }

    return (
        <View className="bg-white h-full">
            <CustomNavBar
                centerConfig={{
                    type: 'title',
                    title: 'Region',
                }}
                backgroundColor="#fff"
                titleStyle={{ color: '#000' }}

                leftConfig={ {
                    show: true
                }}
                showBorder={false}
                borderColor="#374151"
            />
            <ScrollView className="px-5" showsVerticalScrollIndicator={false}
                        showsHorizontalScrollIndicator={false}>
                <Input
                    className="rounded-[36px] "
                    variant="outline"
                    size="md"
                    isDisabled={false}
                    isInvalid={false}
                    isReadOnly={false}
                    style={{
                        marginTop: scaleFont(16),
                        height: scaleFont(56),
                        borderRadius: scaleFont(100),
                        borderColor: '#e2e8f0'
                    }}
                >
                    <InputSlot className="pl-4">
                        <View className="w-6 h-6" style={{
                            width: scaleFont(24),
                            height: scaleFont(24)
                        }}>
                            <SearchIcon></SearchIcon>
                        </View>
                    </InputSlot>
                    <InputField
                        className="text-slate-400 text-sm font-normal font-['Roboto']"
                        placeholderClassName="text-slate-400"
                        placeholder="tanya.hill@example.com"
                        value={searchText}
                        style={{
                            fontSize: scaleFont(16)
                        }}
                        onChangeText={(value) => {
                            setSearchText(value);
                        }}
                        onSubmitEditing={handleSearch}
                    />
                </Input>
                <View className="mt-3 flex-col gap-3">
                    {
                        list.map((item, index) => {
                            return <View key={index} className="flex-row items-center justify-between" style={{ height: scaleFont(48) }}>
                                <View className="inline-flex justify-start items-center gap-4">
                                    <Text className="justify-start text-gray-900 text-base font-medium font-['Inter'] leading-snug" style={{fontSize: scaleFont(16)}}>{item.name}</Text>
                                </View>
                                {
                                    <TouchableOpacity onPress={() => handleSelectDeal(index)}
                                        className="w-5 h-5"
                                        style={{
                                            width: scaleFont(20),
                                            height: scaleFont(20)
                                        }}
                                    >
                                        {item.select ? <SelectIcon /> : <NoSelectIcon />}
                                    </TouchableOpacity>
                                }
                            </View>
                        })
                    }

                </View>

            </ScrollView>
            <Drawer
                isOpen={showDrawer}
                size="none"
                anchor="bottom"
                isKeyboardDismissable={true}

            >
                <DrawerBackdrop className="" />
                <DrawerContent className="rounded-t-lg pt-0 " style={{
                    borderTopLeftRadius: 24,
                    borderTopRightRadius: 24,
                }}>
                    <DrawerBody className="px-3 bg-white pt-0 pb-0">
                        <View className="items-center justify-center">
                            <Box data-layer="Divider" className="Divider w-10 h-1.5 bg-gray-200 rounded-full mt-2"></Box>
                            <Text className="text-center justify-start text-gray-900 text-base font-bold font-['Roboto'] mt-6 leading-7" style={{
                                fontSize: scaleFont(16)
                            }}>Notification of Switching Servers</Text>

                            <View className="w-full gap-2 " style={{
                                marginTop: scaleFont(28)
                            }}>
                                <Text className="text-center justify-start text-gray-900 font-normal font-['Roboto'] leading-tight tracking-tight" style={{fontSize:scaleFont(14)}}>After switching the server, devices already pairedwith the current server cannot be configured in theapp, and previously generated device data cannotbe viewed or deleted.Switch anyway?</Text>
                            </View>
                            <View className="flex w-full flex-row items-center justify-between gap-2 mt-8 ">
                                <TouchableOpacity onPress={handleCancel}
                                    className="w-36 h-11 relative bg-slate-100 rounded-[48px]  items-center justify-center"
                                    style={{
                                        width: scaleFont(36, 4),
                                        height: scaleFont(11, 4)
                                    }}>
                                    <Text
                                        className="justify-center text-gray-900 text-base font-bold font-['Roboto'] leading-tight" style={{fontSize: scaleFont(16)}}>
                                        Cancel
                                    </Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    className="w-36 h-11 relative bg-gray-900 rounded-[48px] items-center justify-center"
                                    style={{
                                        width: scaleFont(36, 4),
                                        height: scaleFont(11, 4),
                                        
                                    }}
                                    onPress={handleConfirm}>
                                    <Text
                                        className="text-center justify-center text-base-primary-foreground text-white font-bold font-['Roboto']" style={{fontSize: scaleFont(16)}}>
                                        Switch
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </DrawerBody>
                </DrawerContent>
            </Drawer>
        </View>
    );
};

export default MemberManagement;

const styles = StyleSheet.create({
    headerTitle: {
        fontSize: scaleFont(18),
        color: '#121A26'
    },
    box: {
        height: scaleFont(60),
        paddingRight: scaleFont(16),
        paddingLeft: scaleFont(16),
    },
    boxLeftTxt: {
        fontSize: scaleFont(14),
        color: '#121A26'
    },
});
