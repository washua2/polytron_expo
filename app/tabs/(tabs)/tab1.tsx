import React, { useState, useMemo, useCallback, useEffect, useRef } from "react";
import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { Image } from "@/components/ui/image";
import { LinearGradient } from 'expo-linear-gradient';
import { Input, InputField, InputSlot } from "@/components/ui/input";
import { FlatList, SafeAreaView, ScrollView, TouchableOpacity, View, ImageBackground, Platform } from "react-native";
import { router } from "expo-router";
import { SvgXml } from "react-native-svg";
import SearchIcon from "@/assets/icons/SearchIcon";
import FilterIcon from "@/assets/icons/FilterIcon";
import SetIcon from "@/assets/images/tab1/SetIcon";
import SwitchIcon from "@/assets/images/tab1/SwitchIcon";
import CheckIcon from "@/assets/images/tab1/CheckIcon";
import { CommonStyles, scaleFont } from '@/styles/common'
import LiveList from '@/components/common/LiveList'
import MenuBgIcon from '@/assets/images/home/MenuBgIcon'
import { DeviceIcon, MemberIcon, WarningIcon } from '@/assets/images/tab1/Icons'
import AddIcon from "@/assets/images/tab1/AddIcon";
import AutoIcon from "@/assets/images/tab1/AutoIcon";
import ScanIcon from "@/assets/images/tab1/ScanIcon";
import Constants from "expo-constants";
import DeviceCardSkeleton from '@/components/skeleton/DeviceCardSkeleton';
import LiveListSkeleton from '@/components/skeleton/LiveListSkeleton';
import Skeleton, { SkeletonText } from '@/components/ui/skeleton';
import { useAppContext } from '@/context/AppContext';
import { Drawer, DrawerBackdrop, DrawerBody, DrawerContent } from "@/components/ui/drawer";
import CloseIcon from "@/assets/images/search/CloseIcon";
import { throttle } from '@/utils/debounceThrottle';

// 类型定义
interface DeviceItem {
    icon: React.ReactElement;
    name: string;
    desc: string;
}

interface MenuItem {
    name: string;
    num: number;
    navIndex: number;
}

interface DropdownItem {
    name: string;
    onPress: () => void;
    icon?: React.ReactElement;
}

// 优化的设备卡片组件
const DeviceCard = React.memo(({ item, index }: { item: DeviceItem, index: number }) => {
    return (
        <View
            key={index}
            className=" bg-white flex-1 min-w-[140px] max-w-[48%] w-[160px]"
            style={{
                width: scaleFont(160),
                height: scaleFont(160),
                marginTop: scaleFont(16),
                paddingLeft: scaleFont(20),
                paddingRight: scaleFont(20),
                paddingTop: scaleFont(16),
                paddingBottom: scaleFont(16),
                borderRadius: scaleFont(20),
                boxShadow: "0 6px 36px 0 rgba(198, 203, 220, 0.20)"
            }}
        >
            <View style={CommonStyles.size8}>
                {item.icon}
            </View>
            <Text
                className="justify-start text-gray-900  font-['Roboto']  font-bold "
                style={{
                    fontSize: scaleFont(14),
                    marginTop: scaleFont(8)
                }}
            >
                {item.name}
            </Text>
            <Text
                className="justify-start   font-['Roboto'] text-nowrap "
                numberOfLines={1}
                style={{
                    color: '#64748B',
                    fontWeight: 400,
                    fontSize: scaleFont(10),
                    marginTop: scaleFont(4),
                }}
            >
                {item.desc}
            </Text>

            <Box className="items-center justify-center " style={{
                marginTop: scaleFont(16)
            }}>
                <TouchableOpacity
                    className="relative bg-zinc-100 rounded-full  flex-row items-center justify-center active:bg-black active:text-white gap-1"
                    style={{
                        width: scaleFont(28, 4),
                        height: scaleFont(8, 4)
                    }}
                >
                    <Text data-layer="Active"
                        className="Active text-center justify-start text-gray-900 text-sm font-bold font-['Roboto'] leading-normal active:text-white ">
                        Enter
                    </Text>
                    <View className="w-3 h-3 ">
                        <SvgXml xml='<svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5.30078 2.13762L8.56078 5.39762C8.94578 5.78262 8.94578 6.41262 8.56078 6.79762L5.30078 10.0576" stroke="#121A26" stroke-width="1.6" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>' width="100%" height="100%" />
                    </View>
                </TouchableOpacity>
            </Box>
        </View>
    );
});

export default function Tab1() {
    const { state, dispatch } = useAppContext();
    const [searchText, setSearchText] = useState('');
    // 加载状态管理
    const [isLoading, setIsLoading] = useState(true);
    const [isDeviceLoading, setIsDeviceLoading] = useState(true);
    const [isLiveListLoading, setIsLiveListLoading] = useState(true);
    const [showFilterDrawer, setShowFilterDrawer] = useState(false);
    const [showFilterManage, setShowFilterManage] = useState(false)
    const [columns, setColumns] = useState(1)
    const [sortType, setSortType] = useState<'alarm' | 'default'>('default')
    // 添加 ScrollView 引用
    const navScrollViewRef = useRef<ScrollView>(null)
    const cutColumn = (index: number) => {
        setShowFilterManage(false)
        setShowFilterDrawer(false)
        setColumns(index + 1)
    };

    const handleSortChange = (type: 'alarm' | 'default') => {
        setSortType(type);
        setShowFilterDrawer(false);
        setShowFilterManage(false);
    };
    // 从 context 中获取 isHasDevice
    const isHasDevice = state.isHasDevice;

    // 使用useMemo优化设备列表，避免每次渲染都重新创建对象
    const deviceList = useMemo(() => [
        {
            icon: <DeviceIcon />,
            name: "Device",
            desc: 'Smart Beginner\'s Guide'
        },
        {
            icon: <MemberIcon />,
            name: "Member",
            desc: 'Smart Beginner\'s Guide'
        },
        {
            icon: <WarningIcon />,
            name: "Warning",
            desc: 'Smart Beginner\'s Guide'
        }
    ], []);
    const [currentType, setCurrentType] = useState(0)
    const [showManage, setShowManage] = useState(false)
    const [showMenu, setShowMenu] = useState(false)
    const [showAddDropdown, setShowAddDropdown] = useState(false)
    // 使用useMemo优化菜单列表
    const menuList = useMemo(() => [
        {
            name: 'Office Area',
            num: 2,
            navIndex: 2  // 对应 navList 中的 'Office area'
        },
        {
            name: 'Meeting Room',
            num: 1,
            navIndex: 1  // 对应 navList 中的 'Meeting Room'
        },
    ], [])

    const navList = useMemo(() => ['All Cameras', 'Meeting Room', 'Office area'], [])

    // 模拟LiveList数据
    const mockLiveData = useMemo(() => [
        {
            id: '1',
            title: 'Office area',
            streamUrl: 'http://192.168.1.109:8889/demo_wrtc/whep',
            coverUrl: 'https://example.com/cover1.jpg',
            ip: '182.168.200.29',
            viewerCount: 1245,
            isLive: true,
            isPin: false,
            hasAlarm: true,
            alarmCount: 3,
            lastUpdateTime: new Date('2024-01-15T10:30:00'),
            category: 'Office area'
        },
        {
            id: '2',
            title: 'Meeting room',
            streamUrl: 'http://192.168.1.109:8889/demo_wrtc/whep',
            ip: '182.168.200.2',
            coverUrl: 'https://example.com/cover2.jpg',
            viewerCount: 3200,
            isLive: true,
            isPin: false,
            hasAlarm: false,
            alarmCount: 0,
            lastUpdateTime: new Date('2024-01-15T09:15:00'),
            category: 'Meeting Room'
        },
        {
            id: '3',
            title: 'Tea room',
            streamUrl: 'http://192.168.1.109:8889/demo_wrtc/whep',
            ip: '182.168.1.12',
            coverUrl: 'https://example.com/cover1.jpg',
            viewerCount: 1245,
            isLive: true,
            isPin: false,
            hasAlarm: true,
            alarmCount: 1,
            lastUpdateTime: new Date('2024-01-15T11:45:00'),
            category: 'Office area'
        },
        {
            id: '4',
            title: 'IT room',
            streamUrl: 'http://192.168.1.109:8889/demo_wrtc/whep',
            coverUrl: 'https://example.com/cover2.jpg',
            ip: '182.168.200.4',
            viewerCount: 3200,
            isLive: true,
            isPin: false,
            hasAlarm: false,
            alarmCount: 0,
            lastUpdateTime: new Date('2024-01-15T08:20:00'),
            category: 'Office area'
        },
        {
            id: '5',
            title: 'Office area2',
            streamUrl: 'http://192.168.1.109:8889/demo_wrtc/whep',
            coverUrl: 'https://example.com/cover1.jpg',
            ip: '182.168.200.7',
            viewerCount: 1245,
            isLive: true,
            isPin: false,
            hasAlarm: true,
            alarmCount: 2,
            lastUpdateTime: new Date('2024-01-15T12:10:00'),
            category: 'Office area'
        },
        {
            id: '6',
            title: 'Meeting room2',
            streamUrl: 'http://192.168.1.109:8889/demo_wrtc/whep',
            coverUrl: 'https://example.com/cover2.jpg',
            ip: '182.168.200.21',
            viewerCount: 3200,
            isLive: true,
            isPin: false,
            hasAlarm: false,
            alarmCount: 0,
            lastUpdateTime: new Date('2024-01-15T07:30:00'),
            category: 'Meeting Room'
        },
    ], []);

    // 根据nav类型过滤LiveList数据
    const filteredLiveData = useMemo(() => {
        if (currentType === 0) {
            // All Cameras - 显示所有数据
            return mockLiveData;
        } else {
            // 根据选中的nav类型过滤数据
            const selectedCategory = navList[currentType];
            return mockLiveData.filter(item => item.category === selectedCategory);
        }
    }, [currentType, mockLiveData, navList]);

    // 根据搜索文本进一步过滤数据
    const searchFilteredData = useMemo(() => {
        if (!searchText.trim()) {
            return filteredLiveData;
        }
        return filteredLiveData.filter(item =>
            item.title.toLowerCase().includes(searchText.toLowerCase())
        );
    }, [filteredLiveData, searchText]);

    // 模拟数据加载
    useEffect(() => {
        const loadData = async () => {
            try {
                // 模拟API调用延迟
                await new Promise(resolve => setTimeout(resolve, 1500));

                // 模拟设备数据加载
                setIsDeviceLoading(false);

                // 模拟LiveList数据加载
                await new Promise(resolve => setTimeout(resolve, 1000));
                setIsLiveListLoading(false);

                // 整体加载完成
                setIsLoading(false);
            } catch (error) {
                console.error('数据加载失败:', error);
                setIsLoading(false);
                setIsDeviceLoading(false);
                setIsLiveListLoading(false);
            }
        };

        loadData();
    }, []);

    // 优化事件处理函数 - 添加防抖节流处理
    const handleSearch = useCallback(() => {
        console.log('搜索内容:', searchText);
        // 可以在这里添加实际的搜索功能
    }, [searchText]);

    // 取消防抖：提交时直接搜索

    // 节流管理切换 - 500ms 间隔
    const throttledShowManage = useMemo(
        () => throttle(() => {
            setShowMenu(false);
            setShowManage(prev => !prev);
        }, 500),
        []
    );

    const handleShowManage = useCallback(() => {
        throttledShowManage();
    }, [throttledShowManage]);

    const lookAllDevice = useCallback(() => {
        closeAllDropdown();
        router.push('/device/All');
    }, []);

    const closeAllDropdown = useCallback(() => {
        setShowManage(false);
        setShowMenu(false);
        setShowAddDropdown(false);
    }, []);

    // 节流标签切换 - 200ms 间隔
    const throttledTabChange = useMemo(
        () => throttle((index: number) => {
            setCurrentType(index);
            // 自动滚动到激活的标签
            if (navScrollViewRef.current) {
                // 使用 setTimeout 确保状态更新后再滚动
                setTimeout(() => {
                    if (navScrollViewRef.current) {
                        // 计算每个标签的宽度：paddingLeft + paddingRight + 内容宽度 + marginRight
                        const paddingHorizontal = scaleFont(22) * 2; // 左右内边距
                        const marginRight = scaleFont(16); // 右边距
                        const estimatedTextWidth = scaleFont(80); // 估算文本宽度
                        const itemWidth = paddingHorizontal + marginRight + estimatedTextWidth;

                        // 计算滚动位置
                        let scrollX = 0;
                        if (index > 0) {
                            // 让激活的标签尽可能居中显示
                            scrollX = Math.max(0, (index * itemWidth) - scaleFont(60));
                        }

                        navScrollViewRef.current.scrollTo({
                            x: scrollX,
                            animated: true
                        });
                    }
                }, 50);
            }
        }, 200),
        []
    );

    const handleTabChange = useCallback((index: number) => {
        throttledTabChange(index);
    }, [throttledTabChange]);

    // 节流菜单切换 - 300ms 间隔
    const throttledMenuToggle = useMemo(
        () => throttle(() => {
            setShowMenu(prev => !prev);
        }, 300),
        []
    );

    const handleMenuToggle = useCallback(() => {
        throttledMenuToggle();
    }, [throttledMenuToggle]);

    // 节流添加下拉菜单切换 - 300ms 间隔
    const throttledAddDropdownToggle = useMemo(
        () => throttle(() => {
            setShowAddDropdown(prev => !prev);
        }, 300),
        []
    );

    const handleAddDropdownToggle = useCallback(() => {
        throttledAddDropdownToggle();
    }, [throttledAddDropdownToggle]);

    // 取消防抖：输入即刻更新本地状态
    const handleSearchTextChange = useCallback((value: string) => {
        setSearchText(value);
    }, []);

    // 优化样式常量
    const gradientColors = useMemo(() => ['#ffffff', '#f2f2f2'] as const, []);
    const gradientStart = useMemo(() => ({ x: 0, y: 0 }), []);
    const gradientEnd = useMemo(() => ({ x: 0, y: 1 }), []);

    // 优化下拉菜单数据
    const groupOptions = useMemo(() => ['VIZZl0 Group', 'Apple Inc'], []);
    const addDropdownOptions = useMemo((): DropdownItem[] => [
        {
            name: 'Scan to Add',
            onPress: () => {
                setShowAddDropdown(false);
                router.push('/common/scan');
            },
            icon: <ScanIcon />
        },
        {
            name: 'Automatic Identification',
            onPress: () => {
                setShowAddDropdown(false);
                router.push('/device/selectWifi');
            },
            icon: <AutoIcon />
        },
        {
            name: 'Manually Add',
            onPress: () => {
                setShowAddDropdown(false);
                router.push('/device/addDevice');
            },
            icon: <AddIcon />
        }
    ], []);

    return (
        <LinearGradient
            colors={gradientColors}
            start={gradientStart}
            end={gradientEnd}
            style={{ flex: 1 }}
            className="h-full"
        >
            <View className="absolute top-0  left-0 bottom-0 right-0 w-[100vw] h-[100vh] z-1 ">
                <SafeAreaView style={{
                    backgroundColor: 'transparent',
                    paddingTop: Platform.OS === 'android' ? Constants.statusBarHeight : 0,
                }}>
                </SafeAreaView>
                <View className="pl-5 pr-5 h-full " style={{
                    paddingLeft: scaleFont(20),
                    paddingRight: scaleFont(20),
                    zIndex: 88
                }}>
                    <View className="flex-row justify-between items-center " style={{
                        paddingTop: scaleFont(16),
                        zIndex: 88

                    }}>
                        <View className="flex flex-row items-center gap-[12px] relative">

                            {isLoading ? (
                                <Skeleton
                                    width={scaleFont(50)}
                                    height={scaleFont(50)}
                                    borderRadius={scaleFont(25)}
                                />
                            ) : (
                                <TouchableOpacity onPress={() => router.push("/profile/edit")}>
                                    <Image size="none" source={require('@/assets/images/temp/avatar.png')} alt="image"
                                        className="w-[50px] h-[50px]"></Image>
                                </TouchableOpacity>
                            )}

                            <View className="z-8 " style={{
                                zIndex: 88
                            }}>
                                <TouchableOpacity onPress={handleShowManage} className="flex-row items-center gap-1">
                                    <View className="relative z-9">
                                        <Text data-layer="VIZZlO Group"
                                            className="VizzloGroup justify-start text-gray-900 text-xl font-bold font-['Roboto'] leading-snug tracking-tight">VIZZlO
                                            Group
                                        </Text>


                                    </View>


                                    <View style={{
                                        width: scaleFont(12),
                                        height: scaleFont(8)
                                    }}>
                                        <SvgXml xml='<svg width="9" height="6" viewBox="0 0 9 6" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M3.71679 5.01341C4.11715 5.51774 4.88285 5.51774 5.28321 5.01341L7.9757 1.62176C8.49596 0.966397 8.02925 0 7.19249 0H1.80751C0.970755 0 0.504042 0.966398 1.0243 1.62176L3.71679 5.01341Z" fill="#121A26"/>
</svg>' width="100%" height="100%" />
                                    </View>
                                </TouchableOpacity>

                                <Text data-layer="2 devices"
                                    style={{
                                        color: "#64748B",
                                    }
                                    }
                                    className="Devices left-0 top-0  justify-start text-[#64748B] text-base font-normal font-['Roboto']  tracking-tight mt-2">2
                                    devices
                                </Text>
                            </View>
                            {
                                !showManage ? null :
                                    <View
                                        className="absolute  rounded-2xl overflow-hidden"
                                        style={{
                                            width: scaleFont(213),
                                            top: scaleFont(30),
                                            left: 0,
                                            backgroundColor: '#fff',
                                            zIndex: 99,
                                            boxShadow: '0 6px 30px 0 rgba(103, 107, 121, 0.25)'
                                        }}>

                                        {
                                            groupOptions.map((item, index) => {
                                                return (
                                                    <TouchableOpacity onPress={() => setShowManage(false)} key={index} className="flex-row items-center justify-between "
                                                        style={{
                                                            height: scaleFont(54),
                                                            paddingLeft: scaleFont(16),
                                                            paddingRight: scaleFont(16),
                                                            backgroundColor: index == 0 ? "#f9fafb" : "#fff",
                                                        }}>
                                                        <Text
                                                            className="justify-start text-slate-500  font-bold font-['Roboto'] "
                                                            style={{
                                                                color: index == 0 ? "#0066FF" : "#64748B",
                                                                fontWeight: index == 0 ? "bold" : "400",
                                                                fontSize: scaleFont(16),
                                                            }}>
                                                            {item}
                                                        </Text>
                                                        <View style={{
                                                            width: scaleFont(16),
                                                            height: scaleFont(16)
                                                        }}>
                                                            {index == 0 ? <CheckIcon /> : null}
                                                        </View>
                                                    </TouchableOpacity>
                                                )
                                            })
                                        }
                                        <TouchableOpacity onPress={() => {
                                            router.push('/scene/Management')
                                            setShowManage(false)
                                        }}
                                            className="flex-row items-center justify-between" style={{
                                                height: scaleFont(54),
                                                paddingLeft: scaleFont(16),
                                                paddingRight: scaleFont(16),
                                                borderTopWidth: 1,
                                                borderTopColor: "#F3F4F6"
                                            }}>
                                            <Text className='font-normal leading-loose tracking-tight' style={{
                                                fontSize: scaleFont(16),
                                                color: "#121A26"
                                            }}>
                                                Management
                                            </Text>
                                            <View style={{
                                                width: scaleFont(20),
                                                height: scaleFont(20)
                                            }}>
                                                <SetIcon />
                                            </View>
                                        </TouchableOpacity>

                                    </View>
                            }
                        </View>

                        <TouchableOpacity onPress={handleAddDropdownToggle}>
                            <View className="w-[50px] h-[50px]" style={{
                                width: scaleFont(50),
                                height: scaleFont(50),
                            }}>
                                <SvgXml xml=' <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <rect width="40" height="40" rx="20" fill="#F9FAFB"/>
                                    <path d="M26 20H14M20 26V14" stroke="#121A26" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                </svg>' width="100%" height="100%" />
                            </View>

                            {
                                !showAddDropdown ? null :
                                    <View
                                        className="absolute  w-52 bg-white rounded-2xl overflow-hidden"
                                        style={{
                                            width: scaleFont(232),
                                            top: scaleFont(54),
                                            right: 0,
                                            backgroundColor: '#fff',
                                            boxShadow: '0 6px 30px 0 rgba(103, 107, 121, 0.25)',
                                            zIndex: 99
                                        }}>
                                        {addDropdownOptions.map((option, index) => (
                                            <TouchableOpacity
                                                key={index}
                                                onPress={option.onPress}
                                                className="flex-row items-center"
                                                style={{
                                                    height: scaleFont(54),
                                                    paddingLeft: scaleFont(16),
                                                }}
                                            >
                                                <View style={{
                                                    width: scaleFont(20),
                                                    height: scaleFont(20),
                                                    marginRight: scaleFont(8)
                                                }}>
                                                    {option.icon}
                                                </View>
                                                <Text className='font-normal leading-loose tracking-tight' style={{
                                                    fontSize: scaleFont(16),
                                                    color: "#121A26"
                                                }}>
                                                    {option.name}
                                                </Text>
                                            </TouchableOpacity>
                                        ))}

                                    </View>
                            }
                        </TouchableOpacity>

                    </View>

                    {isLoading ? (
                        <Skeleton
                            width="100%"
                            height={scaleFont(56)}
                            borderRadius={scaleFont(36)}
                            style={{ marginTop: scaleFont(24) }}
                        />
                    ) : (
                        <Input
                            className="rounded-full mt-6 border "
                            variant="outline"
                            size="md"
                            isDisabled={false}
                            isInvalid={false}
                            isReadOnly={false}
                            style={{
                                height: scaleFont(56),
                                zIndex: 1,
                                borderColor: "#F3F4F6"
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
                                placeholderClassName="text-slate-400"
                                placeholder="Search"
                                value={searchText}
                                style={{
                                    fontSize: scaleFont(16),
                                    color: '#94A3B8'
                                }}
                                onChangeText={handleSearchTextChange}
                                onSubmitEditing={handleSearch}
                            />
                            <InputSlot
                                className="pr-3"
                                onPress={() => setSearchText('')}
                            >
                                <TouchableOpacity onPress={() => setShowFilterDrawer(true)} className="w-[24px] h-[24px]" style={{
                                    width: scaleFont(24),
                                    height: scaleFont(24)
                                }}>
                                    <FilterIcon></FilterIcon>
                                </TouchableOpacity>
                            </InputSlot>
                        </Input>
                    )}

                    <Box className="flex-row items-center justify-between  " style={{
                        paddingBottom: scaleFont(20),
                        paddingTop: scaleFont(24),
                    }}>
                        {isLoading ? (
                            <>
                                <SkeletonText
                                    lines={1}
                                    width={scaleFont(120)}
                                    height={scaleFont(18)}
                                />
                                <SkeletonText
                                    lines={1}
                                    width={scaleFont(60)}
                                    height={scaleFont(14)}
                                />
                            </>
                        ) : (
                            <>
                                <Text
                                    className="AllScenarios justify-start text-gray-900 text-lg  font-['Roboto'] leading-snug tracking-tight font-bold"
                                    style={{
                                        fontSize: scaleFont(18),
                                    }}>All Scenes
                                </Text>

                                <TouchableOpacity onPress={() => router.push('/camera/searchPage')}>
                                    <Text className="text-right justify-center text-sm font-bold font-['Roboto'] "
                                        style={{
                                            fontSize: scaleFont(14),
                                            color: "#0066FF"
                                        }}>
                                        See All
                                    </Text>
                                </TouchableOpacity>
                            </>
                        )}
                    </Box>
                    <Box className="flex-row items-center justify-between mb-6 relative " style={{
                        zIndex: 9,
                    }}>


                        <ScrollView
                            ref={navScrollViewRef}
                            className="gap-4 w-full"
                            horizontal={true}
                            showsVerticalScrollIndicator={false}
                            showsHorizontalScrollIndicator={false}
                            style={{
                                zIndex: 9
                            }}>
                            {isLoading ? (
                                // 标签页骨架屏
                                Array.from({ length: 3 }).map((_, index) => (
                                    <Skeleton
                                        key={index}
                                        width={scaleFont(100)}
                                        height={scaleFont(36)}
                                        borderRadius={scaleFont(18)}
                                        style={{ marginRight: scaleFont(16) }}
                                    />
                                ))
                            ) : (
                                navList.map((item, index) => (
                                    <TouchableOpacity
                                        key={index}
                                        onPress={() => handleTabChange(index)}
                                        className=" px-5 py-3  rounded-full inline-flex justify-center items-center gap-2 mr-4 "
                                        style={{
                                            backgroundColor: index == currentType ? '#121A26' : '#f4f4f5',
                                            paddingTop: scaleFont(12),
                                            paddingBottom: scaleFont(12),
                                            paddingLeft: scaleFont(22),
                                            paddingRight: scaleFont(22),
                                        }}>
                                        <Text
                                            className=" text-center justify-start text-white  font-bold font-['Roboto'] "
                                            style={{
                                                color: index == currentType ? '#f8fafc' : '#121A26',
                                                fontWeight: index == currentType ? 'bold' : 'normal',
                                                fontSize: scaleFont(12),
                                            }}>
                                            {item}
                                        </Text>
                                    </TouchableOpacity>
                                ))
                            )}

                        </ScrollView>
                        {isLoading ? (
                            <Skeleton
                                width={scaleFont(50)}
                                height={scaleFont(50)}
                                borderRadius={scaleFont(25)}
                                style={{ marginLeft: scaleFont(20) }}
                            />
                        ) : (

                            <TouchableOpacity onPress={handleMenuToggle}
                                className="flex-row relative bg-transparent items-center justify-start "
                                style={{
                                    height: scaleFont(50),
                                    width: scaleFont(40),
                                    paddingRight: 0,
                                    zIndex: 9,
                                }}>
                                <LinearGradient
                                    colors={['rgba(255, 255, 255, 0.00)', '#FFFFFF']}     // 先用显眼颜色验证
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 0 }}         // 90deg: 左→右
                                    style={{  height: scaleFont(50),
                                    width: scaleFont(20),}}
                                />
                                    <View className='flex-row absolute left-0 top-0 items-center justify-end w-full h-full' style={{
                                        backgroundColor: 'rgba(255,255,255,0.2)'
                                    }}>

                                        <Image size="none" source={require('@/assets/images/home/menu-icon.png')} alt="image"
                                            className="w-5 h-5 z-10" style={{
                                                width: scaleFont(20),
                                                height: scaleFont(20),
                                            }}></Image>
                                    </View>



                            </TouchableOpacity>
                        )}

                        {
                            !showMenu ? null :
                                <View pointerEvents="box-none"
                                    className="absolute  w-52 bg-white rounded-2xl  overflow-hidden"
                                    style={{
                                        width: scaleFont(213),
                                        top: scaleFont(40),
                                        right: 0,
                                        backgroundColor: '#fff',
                                        zIndex: 9,
                                        boxShadow: '0 6px 30px 0 rgba(103, 107, 121, 0.25)',

                                    }}>
                                    <ScrollView showsVerticalScrollIndicator={false}
                                        showsHorizontalScrollIndicator={false}>

                                        {
                                            menuList.map((item, index) => {
                                                return (
                                                    <TouchableOpacity onPress={() => {
                                                        setShowMenu(false)
                                                        // 切换到对应的 nav 标签
                                                        handleTabChange(item.navIndex)
                                                    }} key={index} className="flex-row items-center justify-between "
                                                        style={{
                                                            height: scaleFont(54),
                                                            paddingLeft: scaleFont(16),
                                                            paddingRight: scaleFont(16),
                                                        }}>
                                                        <Text
                                                            className="justify-start text-slate-500  font-normal font-['Roboto'] leading-loose tracking-tight"
                                                            style={{
                                                                // color: index == 0 ? "#0066FF" : "#64748B",
                                                                color: "#121A26",
                                                                // fontWeight: index == 0 ? "bold" : "400",
                                                                fontWeight: "400",
                                                                fontSize: scaleFont(16),
                                                            }}>
                                                            {item.name}
                                                        </Text>
                                                        <View style={{
                                                            width: scaleFont(16),
                                                            height: scaleFont(16)
                                                        }}>
                                                            <Text
                                                                className="text-right justify-start  font-normal font-['Roboto'] "
                                                                style={{
                                                                    fontSize: scaleFont(14),
                                                                    color: '#64748B'
                                                                }}>
                                                                {item.num}
                                                            </Text>
                                                        </View>
                                                    </TouchableOpacity>
                                                )
                                            })
                                        }
                                        <TouchableOpacity onPress={() => {
                                            setShowMenu(false)
                                            router.push('/scene/scene')
                                        }}
                                            className="flex-row items-center justify-between " style={{
                                                height: scaleFont(54),
                                                paddingLeft: scaleFont(16),
                                                paddingRight: scaleFont(16),
                                                borderTopWidth: scaleFont(1),
                                                borderTopColor: "#F3F4F6"
                                            }}>
                                            <Text className='font-normal leading-loose tracking-tight' style={{
                                                fontSize: scaleFont(16),
                                                color: "#121A26"
                                            }}>
                                                Scene Management
                                            </Text>
                                            <View style={{
                                                width: scaleFont(20),
                                                height: scaleFont(20)
                                            }}>
                                                <SetIcon />
                                            </View>
                                        </TouchableOpacity>
                                        <TouchableOpacity onPress={() => {
                                            setShowMenu(false)
                                            lookAllDevice()
                                        }}
                                            className="flex-row items-center justify-between " style={{
                                                height: scaleFont(54),
                                                paddingLeft: scaleFont(16),
                                                paddingRight: scaleFont(16),
                                            }}>
                                            <Text className='font-normal leading-loose tracking-tight' style={{
                                                fontSize: scaleFont(16),
                                                color: "#121A26"
                                            }}>
                                                All Devices
                                            </Text>
                                            <View style={{
                                                width: scaleFont(20),
                                                height: scaleFont(20)
                                            }}>
                                                <SwitchIcon />
                                            </View>
                                        </TouchableOpacity>
                                    </ScrollView>


                                </View>
                        }

                    </Box>


                    <ScrollView horizontal={false} showsVerticalScrollIndicator={false}
                        showsHorizontalScrollIndicator={false} className="w-full  h-full " style={{
                            zIndex: 1,
                        }}>
                        <View className=" " style={{
                            paddingBottom: scaleFont(120),
                        }}>
                            {isLoading ? (
                                // 加载中的骨架屏
                                isHasDevice ? (
                                    <LiveListSkeleton columns={1} itemCount={4} />
                                ) : (
                                    <View className="flex flex-wrap flex-row items-center justify-between mt-5">
                                        {Array.from({ length: 3 }).map((_, index) => (
                                            <DeviceCardSkeleton key={index} />
                                        ))}
                                        <View
                                            className="mt-4 bg-white flex-1 min-w-[140px] max-w-[48%] h-40 p-5 rounded-[20px] items-center justify-center "
                                            style={CommonStyles.size40}>
                                            <Skeleton
                                                width={scaleFont(40)}
                                                height={scaleFont(40)}
                                                borderRadius={scaleFont(20)}
                                                style={{ marginBottom: scaleFont(12) }}
                                            />
                                            <SkeletonText
                                                lines={1}
                                                width={scaleFont(80)}
                                                height={scaleFont(14)}
                                            />
                                        </View>
                                    </View>
                                )
                            ) : (
                                // 实际内容
                                isHasDevice ? (
                                    isLiveListLoading ? (
                                        <LiveListSkeleton columns={1} itemCount={4} />
                                    ) : (
                                        <LiveList columns={columns} sortType={sortType} data={searchFilteredData}></LiveList>
                                    )
                                ) : (
                                    isDeviceLoading ? (
                                        <View className="flex flex-wrap flex-row items-center justify-between mt-5">
                                            {Array.from({ length: 3 }).map((_, index) => (
                                                <DeviceCardSkeleton key={index} />
                                            ))}
                                            <View
                                                className="mt-4 bg-white flex-1 min-w-[140px] max-w-[48%] h-40 p-5 rounded-[20px] items-center justify-center "
                                                style={CommonStyles.size40}>
                                                <Skeleton
                                                    width={scaleFont(40)}
                                                    height={scaleFont(40)}
                                                    borderRadius={scaleFont(20)}
                                                    style={{ marginBottom: scaleFont(12) }}
                                                />
                                                <SkeletonText
                                                    lines={1}
                                                    width={scaleFont(80)}
                                                    height={scaleFont(14)}
                                                />
                                            </View>
                                        </View>
                                    ) : (
                                        <View className="flex flex-wrap flex-row items-center justify-between">
                                            {deviceList.map((item, index) => (
                                                <DeviceCard key={index} item={item} index={index} />
                                            ))}

                                            <View
                                                className="mt-4 bg-white flex-1 min-w-[140px] max-w-[48%] h-40 p-5 rounded-[20px] items-center justify-center "
                                                style={{
                                                    width: scaleFont(160),
                                                    height: scaleFont(160),
                                                    boxShadow: "0 6px 36px 0 rgba(198, 203, 220, 0.20)"
                                                }}>
                                                <TouchableOpacity onPress={() => router.push('/device/addDevice')}
                                                    className="flex items-center justify-center">
                                                    <View className="w-10 h-10">
                                                        <SvgXml xml='<svg width="39" height="40" viewBox="0 0 39 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M32.118 20.2577C32.5061 20.2577 32.8789 20.3357 33.2364 20.4917C33.5939 20.6478 33.9004 20.8558 34.1557 21.1158C34.4111 21.3758 34.6153 21.6878 34.7686 22.0519C34.9218 22.4159 34.9984 22.7956 34.9984 23.1908C34.9984 23.6068 34.9218 23.9917 34.7686 24.3453C34.6153 24.6989 34.4111 25.0058 34.1557 25.2658C33.9004 25.5258 33.5939 25.7338 33.2364 25.8898C32.8789 26.0458 32.5061 26.1239 32.118 26.1239H23.5075V34.8919C23.5075 35.3079 23.4309 35.6927 23.2777 36.0464C23.1245 36.4 22.9202 36.7068 22.6648 36.9669C22.4095 37.2269 22.1031 37.4349 21.7456 37.5909C21.3881 37.7469 21.0153 37.8249 20.6271 37.8249C20.2186 37.8249 19.8406 37.7469 19.4934 37.5909C19.1461 37.4349 18.8448 37.2269 18.5894 36.9669C18.334 36.7068 18.1298 36.4 17.9766 36.0464C17.8233 35.6927 17.7467 35.3079 17.7467 34.8919V26.1239H9.13624C8.72767 26.1239 8.34975 26.0458 8.00247 25.8898C7.65519 25.7338 7.35388 25.5258 7.09852 25.2658C6.84317 25.0058 6.63889 24.6989 6.48568 24.3453C6.33247 23.9917 6.25586 23.6068 6.25586 23.1908C6.25586 22.7956 6.33247 22.4159 6.48568 22.0519C6.63889 21.6878 6.84317 21.3758 7.09852 21.1158C7.35388 20.8558 7.65519 20.6478 8.00247 20.4917C8.34975 20.3357 8.72767 20.2577 9.13624 20.2577H17.7467V11.4897C17.7467 11.0945 17.8233 10.7148 17.9766 10.3508C18.1298 9.98677 18.334 9.67474 18.5894 9.41472C18.8448 9.1547 19.1461 8.94668 19.4934 8.79066C19.8406 8.63465 20.2186 8.55664 20.6271 8.55664C21.4238 8.55664 22.1031 8.84267 22.6648 9.41472C23.2266 9.98677 23.5075 10.6784 23.5075 11.4897V20.2577H32.118Z" fill="#0065FD" stroke="white" stroke-width="2"/>
</svg>
' width="100%" height="100%" />
                                                    </View>
                                                    <Text data-layer="Type@16"
                                                        className="Type16 justify-start text-gray-900 text-sm font-bold font-['Roboto'] leading-normal tracking-tight mt-3 "
                                                        style={CommonStyles.font14}>
                                                        Add Device
                                                    </Text>
                                                </TouchableOpacity>
                                            </View>
                                        </View>
                                    )
                                )
                            )}
                        </View>
                    </ScrollView>

                </View>
            </View>
            <Drawer
                isOpen={showFilterDrawer}
                size="none"
                anchor="bottom"
                onClose={() => {
                    setShowFilterDrawer(false);
                    setShowFilterManage(false)
                }}
            >
                <DrawerBackdrop className="" />
                <DrawerContent className="rounded-t-lg pt-0 py-0 " style={{
                    borderTopLeftRadius: 24,
                    borderTopRightRadius: 24,
                }}>
                    <DrawerBody className="px-0 py-8 bg-white pt-0">
                        <View className="items-center justify-center">
                            <Box data-layer="Divider" className="Divider w-10 h-1.5 bg-gray-200 rounded-full " style={{
                                width: scaleFont(40),
                                height: scaleFont(1.5, 4),
                            }}></Box>

                            <View className="flex-row items-center justify-between w-full" style={{
                                marginTop: scaleFont(20)
                            }}>
                                <TouchableOpacity onPress={() => setShowFilterDrawer(false)} style={{
                                    width: scaleFont(32),
                                    height: scaleFont(32)
                                }}>
                                    <CloseIcon></CloseIcon>
                                </TouchableOpacity>
                                <Text className="font-bold" style={{
                                    color: '#121A26',
                                    fontSize: scaleFont(16),
                                }}>Filter</Text>
                                <View style={{
                                    width: scaleFont(32),
                                    height: scaleFont(32)
                                }}>
                                </View>
                            </View>

                            <View className="flex-row items-center justify-between w-full" style={{
                                marginTop: scaleFont(24)
                            }}>
                                <Text className="font-medium" style={{
                                    fontSize: scaleFont(14),
                                    color: "#121A26"
                                }}>Select images or videos</Text>
                                <Text className="font-medium" style={{
                                    fontSize: scaleFont(14),
                                    color: "#0066FF"
                                }}>View</Text>
                            </View>
                            <View
                                className="w-full relative bg-gray-50 rounded-xl  "
                                style={{
                                    marginTop: scaleFont(14),
                                    zIndex: 8
                                }}>

                                <View className="flex-row items-center justify-between" style={{
                                    height: scaleFont(40),
                                    paddingLeft: scaleFont(16),
                                    paddingRight: scaleFont(16),
                                }}>
                                    <Text
                                        className="justify-start font-medium font-['Roboto'] "
                                        style={{
                                            fontSize: scaleFont(14),
                                            color:'#121A26'
                                        }}>View mode
                                    </Text>
                                    <TouchableOpacity onPress={() => setShowFilterManage(!showFilterManage)}
                                        className="flex-row items-center">
                                        <Text
                                            className="justify-start text-slate-500  font-normal font-['Roboto'] "
                                            style={{
                                                fontSize: scaleFont(14),
                                                marginRight: scaleFont(6)
                                            }}>grid
                                        </Text>
                                        <View>
                                            <View className="w-[10px] h-[10px]" style={{
                                                width: scaleFont(10),
                                                height: scaleFont(10)
                                            }}>
                                                <SvgXml xml='<svg width="10" height="11" viewBox="0 0 10 11" fill="none"
                                 xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M1.70277 6.28062L4.41887 3.56182C4.73964 3.24073 5.26479 3.24047 5.58588 3.56124L8.30469 6.27734"
                                    stroke="#64748B" stroke-width="1.6" stroke-miterlimit="10" stroke-linecap="round"
                                    stroke-linejoin="round"/>
                            </svg>' width="100%" height="100%" />
                                            </View>
                                            <View className="w-[10px] h-[10px]" style={{
                                                width: scaleFont(10),
                                                height: scaleFont(10)
                                            }}>

                                                <SvgXml xml=' <svg width="10" height="11" viewBox="0 0 10 11" fill="none"
                                 xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M1.70277 3.735L4.41887 6.45381C4.73964 6.77489 5.26479 6.77516 5.58588 6.45439L8.30469 3.73828"
                                    stroke="#64748B" stroke-width="1.6" stroke-miterlimit="10" stroke-linecap="round"
                                    stroke-linejoin="round"/>
                            </svg>' width="100%" height="100%" />
                                            </View>

                                        </View>
                                    </TouchableOpacity>

                                    {
                                        !showFilterManage ? null :
                                            <View
                                                className="absolute  w-52 bg-white rounded-2xl overflow-hidden "
                                                style={{
                                                    width: scaleFont(192),
                                                    top: scaleFont(30),
                                                    right: 0,
                                                    backgroundColor: '#fff',
                                                    zIndex: 99,
                                                    boxShadow: '0 6px 30px 0 rgba(103, 107, 121, 0.25)'

                                                }}>

                                                {
                                                    ['One column', 'Two columns'].map((item, index) => {
                                                        return (
                                                            <TouchableOpacity onPress={() => cutColumn(index)}
                                                                key={index}
                                                                className="flex-row items-center justify-between "
                                                                style={{
                                                                    height: scaleFont(54),
                                                                    paddingLeft: scaleFont(16),
                                                                    paddingRight: scaleFont(16),
                                                                    backgroundColor: (index + 1) == columns ? "#f9fafb" : "#fff",
                                                                }}>
                                                                <Text
                                                                    className="justify-start text-slate-500  font-bold font-['Roboto'] "
                                                                    style={{
                                                                        color: (index + 1) == columns ? "#121A26" : "#64748B",
                                                                        fontWeight: (index + 1) == columns ? "500" : "500",
                                                                        fontSize: scaleFont(16),
                                                                    }}>
                                                                    {item}
                                                                </Text>
                                                                <View style={{
                                                                    width: scaleFont(16),
                                                                    height: scaleFont(16)
                                                                }}>
                                                                    {(index + 1) == columns ? <CheckIcon /> : null}
                                                                </View>
                                                            </TouchableOpacity>
                                                        )
                                                    })
                                                }
                                            </View>
                                    }

                                </View>

                            </View>

                            <View className="flex-row items-center justify-between w-full" style={{
                                marginTop: scaleFont(24)
                            }}>
                                <Text className="font-medium" style={{
                                    fontSize: scaleFont(14),
                                    color:"#121A26"
                                }}>Sort</Text>

                            </View>
                            <View
                                className="w-full relative bg-gray-50 rounded-xl  "
                                style={{
                                    marginTop: scaleFont(14)
                                }}>

                                <TouchableOpacity
                                    onPress={() => handleSortChange('alarm')}
                                    className="flex-row items-center justify-between"
                                    style={{
                                        height: scaleFont(40),
                                        paddingLeft: scaleFont(16),
                                        paddingRight: scaleFont(16),
                                    }}>
                                    <Text
                                        className="justify-start text-gray-900 font-medium font-['Roboto'] "
                                        style={{
                                            fontSize: scaleFont(14),
                                            color: sortType === 'alarm' ? "#121A26" : "#64748B"
                                        }}>Prioritize
                                        alarms
                                    </Text>
                                    <View style={{
                                        width: scaleFont(16),
                                        height: scaleFont(16)
                                    }}>
                                        {sortType === 'alarm' && <CheckIcon />}
                                    </View>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    onPress={() => handleSortChange('default')}
                                    className="flex-row items-center justify-between"
                                    style={{
                                        height: scaleFont(40),
                                        paddingLeft: scaleFont(16),
                                        paddingRight: scaleFont(16),
                                    }}>
                                    <Text
                                        className="justify-start text-gray-900 font-medium font-['Roboto'] "
                                        style={{
                                            fontSize: scaleFont(14),
                                            color: sortType === 'default' ? "#121A26" : "#64748B"
                                        }}>Default sorting
                                    </Text>
                                    <View style={{
                                        width: scaleFont(16),
                                        height: scaleFont(16)
                                    }}>
                                        {sortType === 'default' && <CheckIcon />}
                                    </View>
                                </TouchableOpacity>
                            </View>

                        </View>

                    </DrawerBody>
                </DrawerContent>
            </Drawer>
        </LinearGradient>

    );
}
