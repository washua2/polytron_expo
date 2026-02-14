import React, {useMemo, useRef, useState} from 'react';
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
import {Button} from "@/components/ui/button";
import {router} from "expo-router";
import BackIcon from "@/assets/icons/BackIcon";
import ResultIcon from "@/assets/icons/ResultIcon";
import LiveList from "@/components/common/LiveList";
import {Input, InputField, InputSlot} from "@/components/ui/input";
import SearchIcon from "@/assets/icons/SearchIcon";
import FilterIcon from "@/assets/icons/FilterIcon";
import {scaleFont} from "@/styles/common";
import {Drawer, DrawerBackdrop, DrawerBody, DrawerContent, DrawerFooter} from "@/components/ui/drawer";
import SuccessIcon from "@/assets/icons/SuccessIcon";
import CloseIcon from "@/assets/images/search/CloseIcon";
import CheckIcon from "@/assets/images/tab1/CheckIcon";
import {SvgXml} from "react-native-svg";
import SetIcon from "@/assets/images/tab1/SetIcon";
import CustomNavBar from "@/components/common/NavBar";

const VerifyCode = () => {
    const [searchText, setSearchText] = useState('');

    const [currentType, setCurrentType] = useState(0)
    const [showFilterDrawer, setShowFilterDrawer] = useState(false);
    const [showFilterManage, setShowFilterManage] = useState(false)
    const [columns, setColumns] = useState(1)
    const [sortType, setSortType] = useState<'alarm' | 'default'>('default')

    const LiveListRef = useRef(null);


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

    const handleSearch = () => {
        // 处理搜索逻辑
        console.log('搜索内容:', searchText);
        // 可以在这里添加实际的搜索功能
    };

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

    return (
        <>
            <CustomNavBar
                centerConfig={{
                    type: 'title',
                    title: 'All Scenes',
                }}
                backgroundColor="#fff"
                titleStyle={{ color: '#000' }}

                leftConfig={ {
                    show: true
                }}
                showBorder={false}
                borderColor="#374151"
            />
            <View className="pl-5 pr-5 bg-white">
                <Box className="mt-6 ">
                    <Input
                        className="rounded-full h-14"
                        variant="outline"
                        size="md"
                        isDisabled={false}
                        isInvalid={false}
                        isReadOnly={false}
                        style={{
                            height: scaleFont(56),
                            borderColor: "#E0E6EB"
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
                            className="font-normal font-['Roboto']"
                            placeholderTextColor='#94A3B8'
                            placeholder="Search"
                            value={searchText}
                            style={{
                                fontSize: scaleFont(16)
                            }}
                            onChangeText={(value) => {
                                setSearchText(value);
                            }}
                            onSubmitEditing={handleSearch}
                        />
                        <InputSlot
                            className="pr-3"
                            onPress={() => setSearchText('')}
                        >
                            <TouchableOpacity onPress={() => setShowFilterDrawer(!showFilterDrawer)} className="w-[24px] h-[24px]"
                                              style={{
                                                  width: scaleFont(24),
                                                  height: scaleFont(24)
                                              }}>
                                <FilterIcon></FilterIcon>
                            </TouchableOpacity>
                        </InputSlot>
                    </Input>
                </Box>
                <Box className="flex-row items-center justify-between mt-4 " style={{
                    paddingBottom: scaleFont(16)
                }}>
                    <ScrollView className="gap-4 w-full" horizontal={true} showsVerticalScrollIndicator={false}
                                showsHorizontalScrollIndicator={false}>
                        {
                            navList.map((item, index) => (
                                <TouchableOpacity
                                                  key={index}
                                                  onPress={() => setCurrentType(index)}
                                                  className="  px-5 py-3  rounded-full inline-flex justify-center items-center gap-2 mr-4 "
                                                  style={{
                                                      backgroundColor: index == currentType ? '#121A26' : '#F8FAFC',
                                                      paddingTop: scaleFont(12),
                                                      paddingBottom: scaleFont(12),
                                                      paddingLeft: scaleFont(22),
                                                      paddingRight: scaleFont(22),
                                                  }}>
                                    <Text data-layer="All Cameras"
                                          className="AllCameras text-center justify-start text-white  font-bold font-['Roboto'] "
                                          style={{
                                              color: index == currentType ? '#f8fafc' : '#121A26',
                                              fontWeight: index == currentType ? 'bold' : 'normal',
                                              fontSize: scaleFont(12),
                                          }}>
                                        {item}
                                    </Text>
                                </TouchableOpacity>
                            ))
                        }

                    </ScrollView>
                </Box>
            </View>
            <ScrollView className="  w-full bg-[#fcfcfd]  " showsVerticalScrollIndicator={false}
                        showsHorizontalScrollIndicator={false}>
                <View className="pl-5 pr-5 pb-5">
                    <LiveList columns={columns} sortType={sortType} data={searchFilteredData}></LiveList>
                </View>
            </ScrollView>
            <Drawer
                isOpen={showFilterDrawer}
                size="none"
                anchor="bottom"
                onClose={() => {
                    setShowFilterDrawer(false);
                    setShowFilterManage(false)
                }}
            >
                <DrawerBackdrop className=""/>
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
                                <Text className="font-bold" style={{
                                    fontSize: scaleFont(14),
                                }}>Select images or videos</Text>
                                <Text className="font-bold" style={{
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
                                        className="justify-start text-gray-900  font-bold font-['Roboto'] "
                                        style={{
                                            fontSize: scaleFont(14)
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
                            </svg>' width="100%" height="100%"/>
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
                            </svg>' width="100%" height="100%"/>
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
                                                                                  backgroundColor: (index+1) == columns ? "#f9fafb" : "#fff",
                                                                              }}>
                                                                <Text
                                                                    className="justify-start text-slate-500  font-bold font-['Roboto'] "
                                                                    style={{
                                                                        color: (index+1) == columns ? "#0066FF" : "#64748B",
                                                                        fontWeight: (index+1) == columns ? "bold" : "400",
                                                                        fontSize: scaleFont(16),
                                                                    }}>
                                                                    {item}
                                                                </Text>
                                                                <View style={{
                                                                    width: scaleFont(16),
                                                                    height: scaleFont(16)
                                                                }}>
                                                                    {(index+1) == columns ? <CheckIcon/> : null}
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
                                <Text className="font-bold" style={{
                                    fontSize: scaleFont(14),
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
                                        className="justify-start text-gray-900  font-bold font-['Roboto'] "
                                        style={{
                                            fontSize: scaleFont(14),
                                            color: sortType === 'alarm' ? "#0066FF" : "#121A26"
                                        }}>Prioritize
                                        alarms
                                    </Text>
                                    <View style={{
                                        width: scaleFont(16),
                                        height: scaleFont(16)
                                    }}>
                                        {sortType === 'alarm' && <CheckIcon/>}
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
                                        className="justify-start text-gray-900  font-bold font-['Roboto'] "
                                        style={{
                                            fontSize: scaleFont(14),
                                            color: sortType === 'default' ? "#0066FF" : "#64748B"
                                        }}>Default sorting
                                    </Text>
                                    <View style={{
                                        width: scaleFont(16),
                                        height: scaleFont(16)
                                    }}>
                                        {sortType === 'default' && <CheckIcon/>}
                                    </View>
                                </TouchableOpacity>
                            </View>

                        </View>

                    </DrawerBody>
                </DrawerContent>
            </Drawer>

        </>
    );
};

export default VerifyCode;
