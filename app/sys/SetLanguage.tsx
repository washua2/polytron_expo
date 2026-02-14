import React, { useMemo, useState, useCallback } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    Platform,
} from 'react-native';
import { scaleFont } from "@/styles/common";
import { Input, InputField, InputSlot } from "@/components/ui/input";
import SearchIcon from "@/assets/icons/SearchIcon";
import {
    UsIcon,
    CNIcon, NetIcon, EngIcon, InIcon, RusIcon, FreIcon, JapIcon, GetIcon
} from "@/assets/images/language/icons";
import SelectIcon from "@/assets/images/common/SelectIcon";
import NoSelectIcon from "@/assets/images/common/NoSelectIcon";
import CustomNavBar from "@/components/common/NavBar";
import { Box } from "@/components/ui/box";
import {
    Drawer,
    DrawerBackdrop,
    DrawerBody,
    DrawerContent,
    DrawerFooter,
} from "@/components/ui/drawer";
import { useTranslation } from 'react-i18next';
import i18n from '@/i18n';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LANGUAGE_PERSIST_KEY } from '@/i18n';
import { debounce, throttle } from "@/utils/debounceThrottle";

export default function PageView() {
    const { t } = useTranslation();

    const [searchText, setSearchText] = useState('');
    const [showDrawer, setShowDrawer] = useState(false);
    const [selectText, setSelectText] = useState("English (US)");
    const [selectIndex, setSelectIndex] = useState(0);

    // 防抖处理搜索输入
    const debouncedSearch = useCallback(
        debounce((text: string) => {
            console.log('搜索语言:', text);
            // 这里可以添加实际的搜索逻辑
        }, 300),
        []
    );

    // 节流处理语言选择
    const throttledLanguageSelect = useCallback(
        throttle((index: number, text: string) => {
            setSelectIndex(index);
            setSelectText(text);
            setShowDrawer(true);
        }, 300),
        []
    );

    const languageItems = useMemo(() => ([
        { name: "English (US)", code: 'en', icon: <UsIcon /> },
        { name: "English (ENG)", code: 'en', icon: <EngIcon /> },
        { name: "Indonesian", code: 'id', icon: <InIcon /> },
        { name: "Russia", code: 'ru', icon: <RusIcon /> },
        { name: "French", code: 'fr', icon: <FreIcon /> },
        { name: "Chinese", code: 'zh', icon: <CNIcon /> },
        { name: "Japanese", code: 'ja', icon: <JapIcon /> },
        { name: "Germany", code: 'de', icon: <GetIcon /> },
        { name: "Netherland", code: 'nl', icon: <NetIcon /> },
    ]), []);

    const initialSelectedIndex = useMemo(() => {
        // 默认选择英文 (English US)，索引为 0
        return 0;
    }, []);

    const [selectedLanguage, setSelectedLanguage] = useState(
        languageItems.map((item, i) => ({
            name: item.name,
            code: item.code,
            icon: item.icon,
            selected: i === initialSelectedIndex,
        })) as Array<{ name: string; code: string; icon: React.ReactNode; selected: boolean }>
    );

    const cutLanguage = (index: number, text: string) => {
        throttledLanguageSelect(index, text);
    };

    const handleSearch = () => {
        // 处理搜索逻辑
        console.log('搜索内容:', searchText);
        // 可以在这里添加实际的搜索功能
    };

    const handleSearchTextChange = (text: string) => {
        setSearchText(text);
        debouncedSearch(text);
    };
    const handleCancel = () => {
        setShowDrawer(false)
    }
    const handleConfirm = async () => {
        setShowDrawer(false)
        const next = [...selectedLanguage].map((item, i) => (
            i === selectIndex ? { ...item, selected: true } : { ...item, selected: false }
        ));
        setSelectedLanguage(next);
        const chosen = next[selectIndex];
        try {
            await i18n.changeLanguage(chosen.code);
            await AsyncStorage.setItem(LANGUAGE_PERSIST_KEY, chosen.code);
        } catch (e) {
            // ignore
        }
    }
    return (
        <View className="h-full w-full" style={{
            backgroundColor: "#fff"
        }}>
            <CustomNavBar
                centerConfig={{
                    type: 'title',
                    title: t('language.title'),
                }}
                backgroundColor="#fff"
                titleStyle={{ color: '#000' }}

                leftConfig={{
                    show: true
                }}
                showBorder={false}
                borderColor="#374151"
            />
            <ScrollView className="h-full w-full  " showsVerticalScrollIndicator={false}
                showsHorizontalScrollIndicator={false}>
                <View className="relative pb-5" style={{
                    paddingLeft: scaleFont(20),
                    paddingRight: scaleFont(20),
                }}>
                    <Input
                        className=" "
                        variant="outline"
                        size="md"
                        isDisabled={false}
                        isInvalid={false}
                        isReadOnly={false}
                        style={{
                            height: scaleFont(56),
                            borderRadius: scaleFont(100),
                            borderColor: '#e2e8f0',
                            marginTop: scaleFont(16)
                        }}
                    >
                        <InputSlot className="pl-3">
                            <View className="w-6 h-6" style={{
                                width: scaleFont(24),
                                height: scaleFont(24)
                            }}>
                                <SearchIcon />
                            </View>
                        </InputSlot>
                        <InputField
                            className="text-slate-400 text-sm font-normal font-['Roboto']"
                            placeholder={t('common.search_placeholder')}
                            value={searchText}
                            style={{
                                fontSize: scaleFont(16)
                            }}
                            onChangeText={handleSearchTextChange}
                            onSubmitEditing={handleSearch}
                        />
                    </Input>


                    <View style={{
                        backgroundColor: '#fff',
                        paddingTop: scaleFont(16),
                        paddingBottom: scaleFont(16),
                        borderRadius: scaleFont(12),
                    }}>
                        {
                            selectedLanguage
                                .filter(item => item.name.toLowerCase().includes(searchText.trim().toLowerCase()))
                                .map((item, index) => (
                                <TouchableOpacity key={index} onPress={() => cutLanguage(index, item?.name)}
                                    className="flex-row items-center justify-between" style={{
                                        height: scaleFont(48)
                                    }}>
                                    <View className="flex-row items-center">
                                        <View style={{
                                            width: scaleFont(20),
                                            height: scaleFont(20),
                                            marginRight: scaleFont(16)
                                        }}>
                                            {item.icon}
                                        </View>
                                        <Text className="font-bold" style={{
                                            fontSize: scaleFont(16)
                                        }}>{t(`language.${item.name}`)}</Text>
                                    </View>
                                    <View style={{
                                        width: scaleFont(20),
                                        height: scaleFont(20)
                                    }}>
                                        {item.selected ? <SelectIcon /> : <NoSelectIcon />}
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
                            }}>{t('language.sheet_title')}</Text>

                            <View className="w-full gap-2 " style={{
                                marginTop: scaleFont(28)
                            }}>
                                <Text className="text-center justify-start text-gray-900 font-normal font-['Roboto'] leading-tight tracking-tight" style={{ fontSize: scaleFont(14) }}>{t('language.sheet_desc', { name: t(`language.${selectText}`) })}</Text>
                            </View>
                            <View className="flex w-full flex-row items-center justify-between gap-2 mt-8 ">
                                <TouchableOpacity onPress={handleCancel}
                                    className="w-36 h-11 relative bg-slate-100 rounded-[48px]  items-center justify-center"
                                    style={{
                                        width: scaleFont(36, 4),
                                        height: scaleFont(11, 4)
                                    }}>
                                    <Text
                                        className="justify-center text-gray-900 text-base font-bold font-['Roboto'] leading-tight" style={{ fontSize: scaleFont(16) }}>
                                        {t('common.cancel')}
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
                                        className="text-center justify-center text-base-primary-foreground text-white font-bold font-['Roboto']" style={{ fontSize: scaleFont(16) }}>
                                        {t('common.switch')}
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


const styles = StyleSheet.create({
    headerTitle: {
        fontSize: scaleFont(18),
        color: '#121A26'
    },
});