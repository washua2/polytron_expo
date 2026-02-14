import React, {useEffect, useState, useCallback} from 'react';
import {Box} from "@/components/ui/box";
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ScrollView, Alert,
} from 'react-native';
import {Image} from "@/components/ui/image";
import {router} from "expo-router";
import PhoneIcon from "@/assets/images/device/PhoneIcon.svg";
import ScanIcon from "@/assets/images/device/ScanIcon";
import OtherIcon from "@/assets/images/device/OtherIcon";
import CopyBtn from "@/assets/images/common/CopyBtn";
import {scaleFont} from "@/styles/common";
import {SvgXml} from "react-native-svg";
import {Drawer, DrawerBackdrop, DrawerBody, DrawerContent, DrawerFooter} from "@/components/ui/drawer";
import {Input, InputField, InputSlot} from "@/components/ui/input";
import SelectIcon from "@/assets/images/common/SelectIcon";
import NoSelectIcon from "@/assets/images/common/NoSelectIcon";
import CustomNavBar from "@/components/common/NavBar";
import { useAppContext } from '@/context/AppContext';
import {RadarPulse} from "@/components/common/RadarPulse";
import { debounce, throttle } from '@/utils/debounceThrottle';
import {height} from "dom-helpers";

// 设备数据类型定义
interface Device {
    id: string;
    name: string;
    serialNumber: string;
    image: any;
    isSelected: boolean;
    streamUrl?: string;
    live3dUrl?: string;
}

const VerifyCode = () => {
    const { dispatch } = useAppContext();
    const [code, setCode] = useState<string[]>(['', '', '', '']);
    const [isResending, setIsResending] = useState(false);
    const [showDrawer, setShowDrawer] = useState(false);
    const [selectDeal, setSelectDeal] = useState(false); //
    const [isSelectBox, setIsSelectBox] = useState(true);
    
    // 设备相关状态
    const [devices, setDevices] = useState<Device[]>([]);
    const [isScanning, setIsScanning] = useState(true);
    const [selectedDevices, setSelectedDevices] = useState<string[]>([]);
    const [currentDevice, setCurrentDevice] = useState<Device | null>(null);
    const [editedStreamUrl, setEditedStreamUrl] = useState('');
    const [editedLive3dUrl, setEditedLive3dUrl] = useState('');
    
    // 防抖的输入处理函数
    const debouncedSetStreamUrl = useCallback(
        debounce((value: string) => {
            setEditedStreamUrl(value);
        }, 300),
        []
    );
    
    const debouncedSetLive3dUrl = useCallback(
        debounce((value: string) => {
            setEditedLive3dUrl(value);
        }, 300),
        []
    );
    
    // 模拟设备数据
    const mockDevices: Device[] = [
        {
            id: '1',
            name: 'RAIDEN',
            serialNumber: 'GA0334962',
            image: require('@/assets/images/device/raiden.png'),
            isSelected: false,
            streamUrl: 'rtsp://192.168.1.100:554/stream1',
            live3dUrl: 'http://192.168.1.100:8080/live3d'
        },
        {
            id: '2',
            name: 'POLYTRON',
            serialNumber: 'PT1234567',
            image: require('@/assets/images/device/raiden.png'),
            isSelected: false,
            streamUrl: 'rtsp://192.168.1.101:554/stream1',
            live3dUrl: 'http://192.168.1.101:8080/live3d'
        },
        {
            id: '3',
            name: 'CAMERA-X',
            serialNumber: 'CX7890123',
            image: require('@/assets/images/device/raiden.png'),
            isSelected: false,
            streamUrl: 'rtsp://192.168.1.102:554/stream1',
            live3dUrl: 'http://192.168.1.102:8080/live3d'
        }
    ];

    // 防抖的设备扫描函数
    const debouncedScanDevices = useCallback(
        debounce(() => {
            setIsScanning(true);
            // 模拟扫描延迟
            setTimeout(() => {
                setDevices(mockDevices);
                setIsScanning(false);
            }, 2000);
        }, 300),
        []
    );

    // 模拟设备扫描
    useEffect(() => {
        debouncedScanDevices();
    }, [debouncedScanDevices]);

    // 处理单个设备添加
    const handleAddSingleDevice = (device: Device) => {
        setCurrentDevice(device);
        setEditedStreamUrl(device.streamUrl || '');
        setEditedLive3dUrl(device.live3dUrl || '');
        setShowDrawer(true);
    };

    // 确认按钮点击
    const handleConfirm = () => {
        if (currentDevice) {
            // 添加当前设备到全局状态，使用编辑后的URL
            dispatch({
                type: 'ADD_DEVICE',
                payload: {
                    id: currentDevice.id,
                    name: currentDevice.name,
                    serialNumber: currentDevice.serialNumber,
                    streamUrl: editedStreamUrl || currentDevice.streamUrl,
                    live3dUrl: editedLive3dUrl || currentDevice.live3dUrl,
                    addedAt: new Date().toISOString()
                }
            });
            
            // 关闭弹窗
            setShowDrawer(false);
            setCurrentDevice(null);
            setEditedStreamUrl('');
            setEditedLive3dUrl('');
            
            // 显示成功提示
            Alert.alert(
                'Device added successfully',
                `Device has been successfully added ${currentDevice.name}`,
                [
                    {
                        text: 'Confirm',
                        onPress: () => {
                            // 跳转回tab1页面
                            router.back();
                        }
                    }
                ]
            );
        } else {
            // 批量添加模式
            const selectedDevicesData = devices.filter(device => device.isSelected);
            
            if (selectedDevicesData.length > 0) {
                // 更新全局状态，添加设备并设置isHasDevice为true
                selectedDevicesData.forEach(device => {
                    dispatch({
                        type: 'ADD_DEVICE',
                        payload: {
                            id: device.id,
                            name: device.name,
                            serialNumber: device.serialNumber,
                            streamUrl: device.streamUrl,
                            live3dUrl: device.live3dUrl,
                            addedAt: new Date().toISOString()
                        }
                    });
                });
                
                // 关闭弹窗
                setShowDrawer(false);
                
                // 显示成功提示
                Alert.alert(
                    'Device added successfully',
                    `${selectedDevicesData.length} device has been successfully added. `,
                    [
                        {
                            text: 'Confirm',
                            onPress: () => {
                                // 跳转回tab1页面
                                router.back();
                            }
                        }
                    ]
                );
            } else {
                Alert.alert('Prompt', 'Please first select the device to be added.');
            }
        }
    };

    // 节流的设备选择切换函数
    const throttledToggleDeviceSelection = useCallback(
        throttle((deviceId: string) => {
            setDevices(prevDevices => 
                prevDevices.map(device => 
                    device.id === deviceId 
                        ? { ...device, isSelected: !device.isSelected }
                        : device
                )
            );
            
            setSelectedDevices(prev => 
                prev.includes(deviceId) 
                    ? prev.filter(id => id !== deviceId)
                    : [...prev, deviceId]
            );
        }, 200),
        []
    );

    // 切换设备选择状态
    const toggleDeviceSelection = (deviceId: string) => {
        throttledToggleDeviceSelection(deviceId);
    };

    // 节流的全选/取消全选函数
    const throttledToggleSelectAll = useCallback(
        throttle(() => {
            const allSelected = devices.length > 0 && devices.every(device => device.isSelected);
            const newSelectionState = !allSelected;
            
            setDevices(prevDevices => 
                prevDevices.map(device => ({ ...device, isSelected: newSelectionState }))
            );
            
            setSelectedDevices(newSelectionState ? devices.map(device => device.id) : []);
        }, 300),
        [devices]
    );

    // 全选/取消全选
    const toggleSelectAll = () => {
        throttledToggleSelectAll();
    };

    // 关闭弹窗
    const handleCloseDrawer = () => {
        setShowDrawer(false);
        setCurrentDevice(null);
        setEditedStreamUrl('');
        setEditedLive3dUrl('');
    };

    return (
        <View className='w-full h-full'>
            <CustomNavBar
                centerConfig={{
                    type: 'title',
                    title: 'Add Device',
                }}
                backgroundColor="#fff"
                titleStyle={{ color: '#000' }}

                leftConfig={ {
                    show: true
                }}
                showBorder={false}
                borderColor="#374151"
            />
            <ScrollView style={styles.container} showsVerticalScrollIndicator={false}
                        showsHorizontalScrollIndicator={false}>
                <View className="flex-1 pl-6 pr-6" style={{
                    paddingBottom: scaleFont(20)
                }}>
                    <View
                          className=" bg-white rounded-[20px]  pt-5 pl-4 pb-5 pr-4  mt-4  " style={{
                            boxShadow: "0 6px 36px 0 rgba(198, 203, 220, 0.20)"
                          }}>

                        <Text data-layer="Title"
                              className="   justify-center text-gray-900 text-base font-bold font-['Roboto']  " style={{
                            fontSize: scaleFont(16)
                        }}>Discover Nearby Devices
                        </Text>
                        <Text data-layer=""
                              className=" justify-center text-[#0065FD]  font-normal font-['Roboto']  " style={{
                                  color: "#0065FD",
                            fontSize: scaleFont(13),
                            marginTop: scaleFont(8)
                        }}>{isScanning ? 'Auto-detecting nearby devices...' : `Found ${devices.length} devices`}
                        </Text>
                        <View className="items-center justify-center relative z-10" style={{
                            // marginTop: scaleFont(44),
                            // marginBottom: scaleFont(26),
                            height: scaleFont(140)
                        }}>
                            <View className='absolute w-full items-center ' style={{
                                top: scaleFont(12),
                                left: scaleFont(0),
                                zIndex: 0,
                                // transform: [{
                                //     translateX: scaleFont(-2)
                                // }]
                            }}>
                                <RadarPulse size={60} color="#10b981" waves={5} durationMs={2800} backgroundRings={4} />
                            </View>
                            <View className='relative' style={{
                                zIndex: 10,
                            }}>
                                <PhoneIcon width={scaleFont(33)} height={scaleFont(70)}></PhoneIcon>
                            </View>
                        </View>

                        <View className="items-center justify-center w-full">
                            <Text data-layer=""
                                  className="  text-center justify-center text-slate-500  font-normal font-['Roboto'] leading-tight tracking-tight mt-[12px] pl-3 pr-3"
                                  style={{
                                      fontSize: scaleFont(13),
                                      width: scaleFont(252)
                                  }}>Place the phone as close to the target device as possible.
                            </Text>
                        </View>


                    </View>
                    <View
                        className=" bg-white  "
                        style={{
                            width: '100%',
                            borderRadius: scaleFont(20),
                            marginTop: scaleFont(12),
                            padding: scaleFont(16),
                            boxShadow: "0 6px 36px 0 rgba(198, 203, 220, 0.20)"
                        }}
                    >

                        <View className="flex-row items-center justify-between">
                            <Text
                                className="justify-center text-gray-900 text-base font-bold font-['Roboto']  "
                                style={{
                                    fontSize: scaleFont(16)
                                }}>Detected devices: {devices.length}
                            </Text>
                            <View className="flex-row items-center gap-1">

                                <TouchableOpacity onPress={() => setIsSelectBox(!isSelectBox)}>
                                    <Text
                                        className="flex-row items-center justify-center text-[#0065FD]  font-bold font-['Roboto']  "
                                        style={{
                                            fontSize: scaleFont(14),
                                            color: "#0065FD",
                                        }}>Bulk Add
                                    </Text>
                                </TouchableOpacity>

                                <View style={{
                                    width: scaleFont(10),
                                    height: scaleFont(10),
                                }}>
                                    <SvgXml xml='<svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g clip-path="url(#clip0_1_30050)">
                                    <path d="M5.66821 8.7006C5.66821 9.0694 5.36921 9.36837 5.00079 9.36837C4.6316 9.36837 4.33261 9.0694 4.33261 8.7006V1.28888C4.33261 0.920091 4.6316 0.621094 5.00079 0.621094C5.36921 0.621094 5.66821 0.920081 5.66821 1.28888V8.7006ZM8.70643 4.32696C9.0756 4.32696 9.37458 4.62595 9.37458 4.99475C9.37458 5.36354 9.0756 5.66253 8.70643 5.66253H1.29441C0.925963 5.66253 0.626953 5.36354 0.626953 4.99475C0.626953 4.62595 0.925953 4.32696 1.29441 4.32696H8.70643Z" fill="#0065FD"/>
                                </g>
                                <defs>
                                    <clipPath id="clip0_1_30050">
                                        <rect width="10" height="10" fill="white"/>
                                    </clipPath>
                                </defs>
                            </svg>' width="100%" height="100%"/>
                                </View>
                            </View>
                        </View>

                        <View className="device-list " style={{
                            paddingTop: scaleFont(32),
                        }}>
                            {devices.length === 0 && isScanning ? (
                                <View className="flex items-center justify-center py-8">
                                    <Text className="text-slate-500 text-sm font-normal font-['Roboto']">
                                        Scanning for devices...
                                    </Text>
                                </View>
                            ) : devices.length === 0 ? (
                                <View className="flex items-center justify-center py-8">
                                    <Text className="text-slate-500 text-sm font-normal font-['Roboto']">
                                        No devices found
                                    </Text>
                                </View>
                            ) : (
                                devices.map((device) => (
                                    <View key={device.id} className="flex flex-row items-center justify-between" style={{
                                        marginBottom: scaleFont(28)
                                    }}>
                                        <View className="flex flex-row items-center " style={{
                                            gap: scaleFont(16),
                                        }}>
                                            <Image
                                                size="none"
                                                source={device.image}
                                                alt="image"
                                                className="w-[26px] h-[32px]"
                                                style={{
                                                    width: scaleFont(26),
                                                    height: scaleFont(32),
                                                }}
                                            />
                                            <View>
                                                <Text
                                                    className="justify-center text-gray-900 text-sm font-bold font-['Roboto'] mt-1 "
                                                    style={{
                                                        fontSize: scaleFont(14)
                                                    }}>{device.name}
                                                </Text>
                                                <Text
                                                    className="justify-center text-slate-500 text-xs font-normal font-['Roboto']  "
                                                    style={{
                                                        fontSize: scaleFont(12),
                                                        marginTop: scaleFont(4)
                                                    }}>Serial
                                                    Number: {device.serialNumber}
                                                </Text>
                                            </View>
                                        </View>
                                        {
                                            isSelectBox ? <TouchableOpacity onPress={() => handleAddSingleDevice(device)}
                                                                            className="bg-gray-900 rounded-full inline-flex justify-center items-center gap-2.5"
                                                                            style={{
                                                                                height: scaleFont(32),
                                                                                paddingRight: scaleFont(16),
                                                                                paddingLeft: scaleFont(16),
                                                                            }}>
                                                        <Text
                                                            className="text-center text-white font-bold font-['Roboto'] "
                                                            style={{
                                                                fontSize: scaleFont(14)
                                                            }}>Add
                                                        </Text>
                                                    </TouchableOpacity> :
                                                    <TouchableOpacity onPress={() => toggleDeviceSelection(device.id)}
                                                                      className="w-5 h-5"
                                                                      style={{
                                                                          width: scaleFont(20),
                                                                          height: scaleFont(20)
                                                                      }}
                                                    >
                                                        {device.isSelected ? <SelectIcon/> : <NoSelectIcon/>}
                                                    </TouchableOpacity>
                                        }
                                    </View>
                                ))
                            )}
                        </View>

                        {
                            isSelectBox ? null :
                                <View className="flex w-full flex-row items-center justify-between gap-2 mt-6 " style={{
                                    marginTop: scaleFont(30)
                                }}>
                                    <TouchableOpacity
                                        className="w-36 h-11 relative bg-slate-100 rounded-full items-center justify-center "
                                        style={{
                                            width: scaleFont(36, 4),
                                            height: scaleFont(11, 4)
                                        }}>
                                        <Text
                                            className="justify-center text-gray-900 text-base font-bold font-['Roboto'] "
                                            style={{
                                                fontSize: scaleFont(16)
                                            }}>Cancel
                                        </Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity onPress={() => setShowDrawer(true)}
                                        className="w-36 h-11 relative bg-gray-900 rounded-full items-center justify-center "
                                        style={{
                                            width: scaleFont(36, 4),
                                            height: scaleFont(11, 4)
                                        }}>
                                        <Text
                                            className="text-center justify-center text-base-primary-foreground text-white font-bold font-['Roboto'] "
                                            style={{
                                                fontSize: scaleFont(16)
                                            }}>Confirm
                                        </Text>
                                    </TouchableOpacity>
                                </View>
                        }


                    </View>

                    <View
                        className=" bg-white rounded-[20px]  flex-row items-center justify-center mt-3 "
                        style={{
                            height: scaleFont(24, 4),
                            marginTop: scaleFont(12),
                            paddingRight: scaleFont(18),
                            paddingLeft: scaleFont(18),
                            boxShadow: "0 6px 36px 0 rgba(198, 203, 220, 0.20)"
                        }}>
                        <TouchableOpacity className="flex-1 items-center " onPress={() => router.push('/common/scan')}>
                            <View className="w-[40px] h-[40px] " style={{
                                width: scaleFont(40),
                                height: scaleFont(40),
                                padding: scaleFont(12),
                            }}>
                                <ScanIcon></ScanIcon>
                            </View>

                            <Text data-layer="Title"
                                  className="Title  justify-center items-center bordertext-gray-900  font-normal font-['Roboto']  "
                                  style={{
                                      fontSize: scaleFont(12),
                                      marginTop: scaleFont(5)
                                  }}>Scan to add</Text>
                        </TouchableOpacity>
                        <TouchableOpacity className="flex-1 items-center " onPress={() => router.push('/device/selectWifi')}>
                            <View className="w-[40px] h-[40px] " style={{
                                width: scaleFont(40),
                                height: scaleFont(40)
                            }}>
                                <OtherIcon></OtherIcon>
                            </View>
                            <Text data-layer="Title"
                                  className="Title  justify-center items-center text-gray-900  font-normal font-['Roboto']  "
                                  style={{
                                      fontSize: scaleFont(12),
                                      marginTop: scaleFont(5)
                                  }}>Other platform devices</Text>
                        </TouchableOpacity>
                    </View>
                    <View data-layer="Rectangle 10"
                          className="Rectangle10   bg-white rounded-[20px]  pt-5 pl-4 pb-5 pr-4 mt-3" style={{
                            boxShadow: "0 6px 36px 0 rgba(198, 203, 220, 0.20)"
                          }}>

                        <Text data-layer="Title"
                              className="   justify-center text-gray-900  font-bold font-['Roboto']  " style={{
                            fontSize: scaleFont(15)
                        }}>Add Devices Manually</Text>
                        <Text data-layer="Title"
                              className="Title  h-5 justify-center text-[#0065FD]  font-normal font-['Roboto']   "
                              style={{
                                  fontSize: scaleFont(13),
                                  color: "#0065FD",
                              }}
                        >Security
                        </Text>


                        <Box className=" flex-row flex-wrap justify-between" style={{
                            gap: scaleFont(14),
                            marginTop: scaleFont(12)
                        }}>
                            {
                                [3, 2, 1].map((digit, index) => (
                                    <Box
                                        key={index}
                                        className=" max-w-[46%] h-14 bg-gray-50 rounded-[10px] flex-row items-center justify-start "
                                        style={{
                                            width: scaleFont(144),
                                            height: scaleFont(14, 4),
                                            gap: scaleFont(14),
                                            paddingLeft: scaleFont(14)
                                        }}>
                                        <Image
                                            size="none"
                                            source={require('@/assets/images/device/raiden.png')}
                                            alt="image"
                                            className="w-[21px] h-[26px]" style={{
                                            width: scaleFont(21),
                                            height: scaleFont(26)
                                        }}
                                        />
                                        <Text data-layer="Title"
                                              className="text-gray-900 text-xs font-bold font-['Roboto']">
                                            RAIDEN
                                        </Text>
                                    </Box>
                                ))
                            }
                        </Box>
                    </View>
                </View>

                <Drawer
                    isOpen={showDrawer}
                    size="none"
                    anchor="bottom"
                    isKeyboardDismissable={true}
                    onClose={handleCloseDrawer}
                >
                    <DrawerBackdrop className=""/>
                    <DrawerContent className="rounded-t-lg pt-0 " style={{
                        borderTopLeftRadius: 22,
                        borderTopRightRadius: 22,
                    }}>
                        <DrawerBody className="px-0  bg-white pt-0 ">
                            <View className="items-center justify-center w-full ">
                                <Box data-layer="Divider" className="Divider w-10 h-1.5 bg-gray-200 rounded-full "></Box>
                                <Text
                                    className="text-center justify-center text-gray-900 text-base font-bold font-['Roboto'] mt-5"
                                    style={{
                                        fontSize: scaleFont(16),
                                    }}>
                                    {currentDevice ? `Add ${currentDevice.name}` : 'Automatic Detection Equipment'}
                                </Text>

                                <View className="mt-5 w-full" style={{
                                    marginTop: scaleFont(24)
                                }}>
                                    <Text
                                        className="justify-start text-gray-900  font-bold font-['Roboto'] " style={{
                                        fontSize: scaleFont(14),
                                    }}>Stream
                                        URL
                                    </Text>
                                    <Input
                                        className="w-full border-0 relative bg-gray-50 rounded-2xl    outline-1 outline-offset-[-1px] mt-3"
                                        size="md"
                                        isDisabled={false}
                                        isReadOnly={false}
                                        style={{
                                            height: scaleFont(48),
                                        }}
                                    >
                                        <InputField
                                            className="w-52 justify-start text-gray-900 text-sm font-normal font-['Roboto']"
                                            placeholderClassName="left-0 top-0 absolute justify-start text-slate-400 text-sm font-normal font-['Roboto']"
                                            placeholder="Please enter the address"
                                            value={editedStreamUrl}
                                            onChangeText={debouncedSetStreamUrl}
                                            style={{
                                                fontSize: scaleFont(14)
                                            }}
                                        />
                                        <InputSlot className="pr-3">
                                            <View style={{
                                                width: scaleFont(56),
                                                height: scaleFont(22)
                                            }}>
                                                <CopyBtn/>
                                            </View>
                                        </InputSlot>
                                    </Input>
                                </View>
                                <View className="mt-5 w-full">
                                    <Text
                                        className="justify-start text-gray-900 text-sm font-bold font-['Roboto']" style={{
                                        fontSize: scaleFont(14),
                                    }}>
                                        Live 3D URL
                                    </Text>
                                    <Input
                                        className="w-full border-0 relative bg-gray-50 rounded-2xl   mt-3"
                                        size="md"
                                        isDisabled={false}
                                        isReadOnly={false}
                                        style={{
                                            height: scaleFont(48),
                                        }}
                                    >
                                        <InputField
                                            className="w-52 justify-start text-gray-900 text-sm font-normal font-['Roboto']"
                                            placeholderClassName="left-0 top-0 absolute justify-start text-slate-400 text-sm font-normal font-['Roboto']"
                                            placeholder="Please enter the address"
                                            value={editedLive3dUrl}
                                            onChangeText={debouncedSetLive3dUrl}
                                            style={{
                                                fontSize: scaleFont(14),
                                            }}
                                        />
                                        <InputSlot className="pr-3">
                                            <View style={{
                                                width: scaleFont(56),
                                                height: scaleFont(22)
                                            }}>
                                                <CopyBtn/>
                                            </View>
                                        </InputSlot>
                                    </Input>
                                </View>


                                <View className="flex w-full flex-row items-center justify-between gap-2 mt-6 ">
                                    <TouchableOpacity
                                        onPress={handleCloseDrawer}
                                        className="  relative bg-slate-100 rounded-[48px] items-center justify-center "
                                        style={{
                                            width: scaleFont(36, 4),
                                            height: scaleFont(11, 4)
                                        }}>
                                        <Text
                                            className=" justify-center text-gray-900 text-base font-bold font-['Roboto'] "
                                            style={{
                                                fontSize: scaleFont(16)
                                            }}>Cancel
                                        </Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity
                                        onPress={() => handleConfirm()}
                                        className="w-36 h-11 relative bg-gray-900 rounded-[48px] items-center justify-center"
                                        style={{
                                            width: scaleFont(36, 4),
                                            height: scaleFont(11, 4)
                                        }}>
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

            </ScrollView>
        </View>

    );
};

export default VerifyCode;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        // backgroundColor: '#fff',
        backgroundColor: '#fcfcfd',
    },
    handleCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        alignContent: 'center',
        height: 80,
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        shadowColor: '#000000',
        shadowOffset: {
            width: 0,
            height: 6,
        },
        shadowOpacity: 0.2,
        shadowRadius: 36,
        elevation: 12,
        padding: 12,
        paddingTop: 20,
        marginTop: 12
    },
    shadowContainer: {
        // iOS 阴影
        shadowColor: '#f4f5f8',
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.25,
        shadowRadius: 3.84,

        // Android 阴影
        elevation: 5,

        // 公共样式
        backgroundColor: 'white',
        borderRadius: 8,
        padding: 16,
        height: 80,
    }
})
