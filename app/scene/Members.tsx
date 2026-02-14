import React, {useState, useEffect, useCallback} from 'react';
import {Box} from "@/components/ui/box";
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    Platform,
    Alert,
    RefreshControl,
} from 'react-native';
import {Image} from "@/components/ui/image";
import {router} from "expo-router";
import BackIcon from "@/assets/icons/BackIcon";
import AddIcon from "@/assets/images/scene/AddIcon";
import RightIcon from "@/assets/images/scene/RightIcon";
import {scaleFont} from "@/styles/common";
import {back} from "@/utils";
import {Drawer, DrawerBackdrop, DrawerBody, DrawerContent, DrawerFooter} from "@/components/ui/drawer";
import {Input, InputField} from "@/components/ui/input";
import SelectIcon from "@/assets/images/common/SelectIcon";
import NoSelectIcon from "@/assets/images/common/NoSelectIcon";
import DefAvatar from "@/assets/images/members/DefAvatar";
import InviteAddIcon from "@/assets/images/members/InviteAddIcon";
import {SvgXml} from "react-native-svg";
import CheckIcon from "@/assets/images/tab1/CheckIcon";
import CustomNavBar from "@/components/common/NavBar";
import {debounce, throttle} from "@/utils/debounceThrottle";

// 类型定义
interface Member {
    id: string;
    name: string;
    email: string;
    avatar?: string;
    role: 'creator' | 'admin' | 'member';
    joinDate: string;
    note?: string;
    isOnline?: boolean;
}

interface SceneInfo {
    id: string;
    name: string;
    location: string;
    roomCount: number;
    deviceCount: number;
    management: string;
    creator: string;
}

export default function PageView() {
    // 状态管理
    const [isEnabled, setIsEnabled] = useState(false);
    const [showShareDrawer, setShowShareDrawer] = useState(false);
    const [selectDeal, setSelectDeal] = useState('1');
    const [showDrawer, setShowDrawer] = useState(false);
    const [showManage, setShowManage] = useState(false);
    const [loading, setLoading] = useState(false);
    const [selectedMember, setSelectedMember] = useState<Member | null>(null);
    
    // 数据状态
    const [members, setMembers] = useState<Member[]>([
        {
            id: '1',
            name: 'hid92356590',
            email: 'hid92356590@example.com',
            role: 'creator',
            joinDate: '2025-01-01',
            note: '场景创建者',
            isOnline: true
        }
    ]);
    
    const [sceneInfo, setSceneInfo] = useState<SceneInfo>({
        id: '1',
        name: 'hid92356590',
        location: 'No. 3733 Baishi Road',
        roomCount: 6,
        deviceCount: 2,
        management: '4mps',
        creator: 'hid92356590'
    });
    
    const [availableGroups, setAvailableGroups] = useState([
        { id: '1', name: 'VIZZl0 Group', isSelected: true },
        { id: '2', name: 'Apple Inc', isSelected: false }
    ]);

    // 数据加载
    useEffect(() => {
        loadSceneData();
    }, []);

    const loadSceneData = async () => {
        setLoading(true);
        try {
            // 这里可以添加API调用来获取场景数据
            // const response = await fetchSceneData();
            // setMembers(response.members);
            // setSceneInfo(response.sceneInfo);
        } catch (error) {
            console.error('加载场景数据失败:', error);
            Alert.alert('错误', '加载数据失败，请重试');
        } finally {
            setLoading(false);
        }
    };

    // 使用防抖优化处理函数
    const handleConfirm = useCallback(debounce(() => {
        router.replace('/auth/login');
    }, 200), []);

    const handleDel = useCallback(debounce(() => {
        if (selectedMember) {
            // 这里可以添加删除成员的API调用
            setMembers(prevMembers => prevMembers.filter(member => member.id !== selectedMember.id));
            setShowDrawer(false);
            setSelectedMember(null);
            Alert.alert('成功', '成员已删除');
        }
    }, 300), [selectedMember]);

    const handleShareConfirm = useCallback(debounce(() => {
        setShowShareDrawer(false);
        router.push('/scene/Invite');
    }, 200), []);

    const handleMemberPress = useCallback(debounce((member: Member) => {
        setSelectedMember(member);
        router.push({
            pathname: '/scene/MemberInfo',
            params: { memberId: member.id }
        });
    }, 200), []);

    // 使用节流优化群组选择
    const handleGroupSelect = useCallback(throttle((groupId: string) => {
        setAvailableGroups(prevGroups => 
            prevGroups.map(group => ({
                ...group,
                isSelected: group.id === groupId
            }))
        );
    }, 300), []);

    const handleRemoveMember = useCallback(debounce((member: Member) => {
        setSelectedMember(member);
        setShowDrawer(true);
    }, 200), []);

    // 使用节流优化成员角色变更
    const handleChangeMemberRole = useCallback(throttle((memberId: string, newRole: 'member' | 'admin') => {
        setMembers(prevMembers => prevMembers.map(member => 
            member.id === memberId 
                ? { ...member, role: newRole }
                : member
        ));
        Alert.alert('成功', '成员权限已更新');
    }, 500), []);

    // 使用节流优化刷新操作
    const handleRefresh = useCallback(throttle(() => {
        loadSceneData();
    }, 1000), []);

    return (
        <View className="w-full h-full bg-white relative">
            <CustomNavBar
                centerConfig={{
                    type: 'title',
                    title: '',
                }}
                backgroundColor="#fff"
                titleStyle={{ color: '#000' }}

                leftConfig={ {
                    show: true
                }}
                rightConfig={{
                    show: true,
                    icon: <TouchableOpacity  className="w-6">
                        <AddIcon/>
                    </TouchableOpacity>,
                }}
                showBorder={false}
                borderColor="#374151"
            />

            <ScrollView 
                className="h-full w-full bg-white pb-5" 
                showsVerticalScrollIndicator={false}
                showsHorizontalScrollIndicator={false}
                refreshControl={
                    <RefreshControl
                        refreshing={loading}
                        onRefresh={handleRefresh}
                        colors={['#0066FF']}
                        tintColor="#0066FF"
                    />
                }
            >
                {loading ? (
                    <View className="flex-1 items-center justify-center" style={{ paddingTop: scaleFont(100) }}>
                        <Text style={{ fontSize: scaleFont(16), color: '#64748B' }}>加载中...</Text>
                    </View>
                ) : (
                    <View className="relative " style={{
                        paddingLeft: scaleFont(20),
                        paddingRight: scaleFont(20),
                        paddingTop: scaleFont(16),
                        marginBottom: scaleFont(120),
                    }}>

                    <Box className="flex-row items-center relative" style={{
                        gap: scaleFont(20),
                        zIndex: 8
                    }}>
                        <Image size="none" source={require('@/assets/images/temp/avatar.png')} alt="image"
                               className="w-[50px] h-[50px]"></Image>

                        <Box className=" ">
                            <TouchableOpacity onPress={() => setShowManage(!showManage)} className="flex-row items-center gap-1">
                                <Text
                                      className="VizzloGroup justify-start text-gray-900  font-bold font-['Roboto'] leading-snug tracking-tight" style={{
                                          fontSize: scaleFont(20)
                                }}>
                                    {sceneInfo.name}
                                </Text>

                                <View style={{
                                    width: scaleFont(12),
                                    height: scaleFont(8)
                                }}>
                                    <SvgXml xml='<svg width="9" height="6" viewBox="0 0 9 6" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M3.71679 5.01341C4.11715 5.51774 4.88285 5.51774 5.28321 5.01341L7.9757 1.62176C8.49596 0.966397 8.02925 0 7.19249 0H1.80751C0.970755 0 0.504042 0.966398 1.0243 1.62176L3.71679 5.01341Z" fill="#121A26"/>
</svg>' width="100%" height="100%"/>
                                </View>
                            </TouchableOpacity>

                            <Text
                                className="justify-center text-slate-500  font-normal font-['Roboto'] leading-tight tracking-tight " style={{
                                    fontSize: scaleFont(14)
                            }}>
                                {sceneInfo.roomCount} rooms | {sceneInfo.deviceCount} devices
                            </Text>
                        </Box>

                        {
                            !showManage?null:
                                <View
                                    className="absolute  w-52 bg-white rounded-2xl overflow-hidden "
                                    style={{
                                        width: scaleFont(213),
                                        top: scaleFont(30),
                                        left: 0,
                                        backgroundColor: '#fff',
                                        zIndex: 99,
                                        boxShadow: '0 6px 30px 0 rgba(103, 107, 121, 0.25)'

                                    }}>

                                    {
                                        availableGroups.map((group, index) => {
                                            return (
                                                <TouchableOpacity 
                                                    key={group.id} 
                                                    onPress={() => handleGroupSelect(group.id)}
                                                    className="flex-row items-center justify-between " 
                                                    style={{
                                                        paddingTop: scaleFont(18),
                                                        paddingBottom: scaleFont(18),
                                                        paddingLeft: scaleFont(16),
                                                        paddingRight: scaleFont(16),
                                                        backgroundColor: group.isSelected ? "#f9fafb" : "#fff",
                                                    }}>
                                                    <Text
                                                        className="justify-start text-slate-500  font-normal font-['Roboto'] "
                                                        style={{
                                                            color: group.isSelected ? "#0066FF" : "#64748B",
                                                            fontWeight: group.isSelected ? "bold" : "400",
                                                            fontSize: scaleFont(16),
                                                        }}>
                                                        {group.name}
                                                    </Text>
                                                    <View style={{
                                                        width: scaleFont(16),
                                                        height: scaleFont(16)
                                                    }}>
                                                        {group.isSelected ? <CheckIcon/> : null}
                                                    </View>
                                                </TouchableOpacity>
                                            )
                                        })
                                    }

                                </View>
                        }
                    </Box>

                    <Text
                        className="justify-center text-gray-900 text-lg font-bold font-['Roboto'] leading-7 tracking-tight"
                        style={{
                            marginTop: scaleFont(46),
                            marginBottom: scaleFont(14),
                            fontSize: scaleFont(18)
                        }}>Scene
                        Members ({members.length})
                    </Text>

                    {members.length === 0 ? (
                        <View style={styles.card}>
                            <View className="flex-row items-center justify-center" style={{
                                paddingVertical: scaleFont(20),
                            }}>
                                <Text style={{
                                    fontSize: scaleFont(14),
                                    color: '#64748B',
                                    textAlign: 'center'
                                }}>
                                    暂无成员，点击下方按钮邀请成员
                                </Text>
                            </View>
                        </View>
                    ) : (
                        members.map((member) => (
                            <TouchableOpacity 
                                key={member.id} 
                                onPress={() => handleMemberPress(member)} 
                                style={[styles.card, { backgroundColor: '#F9FAFB' }]}
                            >   
                                <View className="flex-row items-center" style={{
                                    gap: scaleFont(20),
                                }}>
                                    <View style={{
                                        width: scaleFont(40),
                                        height: scaleFont(40)
                                    }}>
                                        <DefAvatar></DefAvatar>
                                    </View>
                                    <View>
                                        <Text className="font-medium " style={styles.cardTitle}>
                                            {member.name} {member.role === 'creator' ? '(me)' : ''}
                                        </Text>
                                        <Text className="mt-1 font-normal" style={styles.cardDesc}>
                                            {member.role === 'creator' ? 'Member creator' : 
                                             member.role === 'admin' ? 'Administrator' : 'Member'}
                                        </Text>
                                    </View>
                                </View>

                                <View>
                                    <View style={{
                                        width: scaleFont(16),
                                        height: scaleFont(16),
                                    }}>
                                        <RightIcon/>
                                    </View>
                                </View>
                            </TouchableOpacity>
                        ))
                    )}
                    <TouchableOpacity onPress={() => setShowShareDrawer(true)} style={styles.card} className="bg-white">
                        <View className="flex-row items-center" style={{
                            gap: scaleFont(20),
                        }}>
                            <View style={{
                                width: scaleFont(40),
                                height: scaleFont(40)
                            }}>
                                <InviteAddIcon></InviteAddIcon>
                            </View>
                            <View>
                                <Text className="font-medium " style={styles.cardTitle}>
                                    Invite Members
                                </Text>
                            </View>
                        </View>

                        <View>

                            <View style={{
                                width: scaleFont(16),
                                height: scaleFont(16),
                            }}>
                                <RightIcon/>
                            </View>
                        </View>
                    </TouchableOpacity>
                    <Text
                        className="justify-center text-gray-900 text-lg font-semibold font-['Roboto'] leading-7 tracking-tight"
                        style={{
                            marginTop: scaleFont(36),
                            marginBottom: scaleFont(14),
                            fontSize: scaleFont(18),
                            letterSpacing:scaleFont(0.2),
                        }}>Area
                    </Text>

                    <View style={styles.cardBox}>
                        <TouchableOpacity className="flex-row justify-between" style={styles.cardTxtContainer}>
                            <Text className="" style={styles.cardLeftTxt}>Scene Name</Text>
                            <View className="flex-row items-center">
                                <Text style={styles.cardRightTxt}>{sceneInfo.name}</Text>
                                <View style={{
                                    width: scaleFont(16),
                                    height: scaleFont(16),
                                }}>
                                    <RightIcon/>
                                </View>
                            </View>
                        </TouchableOpacity>
                        <TouchableOpacity className="flex-row justify-between" style={styles.cardTxtContainer}>
                            <Text className="" style={styles.cardLeftTxt}>Scene Location</Text>
                            <View className="flex-row items-center">
                                <Text style={styles.cardRightTxt}>{sceneInfo.location}</Text>
                                <View style={{
                                    width: scaleFont(16),
                                    height: scaleFont(16),
                                }}>
                                    <RightIcon/>
                                </View>
                            </View>
                        </TouchableOpacity>
                        <TouchableOpacity className="flex-row justify-between" style={styles.cardTxtContainer}>
                            <Text className="" style={styles.cardLeftTxt}>Scene Management</Text>
                            <View className="flex-row items-center">
                                <Text style={styles.cardRightTxt}>{sceneInfo.management}</Text>
                                <View style={{
                                    width: scaleFont(16),
                                    height: scaleFont(16),
                                }}>
                                    <RightIcon/>
                                </View>
                            </View>
                        </TouchableOpacity>
                    </View>


                    </View>
                )}
            </ScrollView>

            <View className="absolute left-0 items-center justify-center bottom-8 w-full">
                <TouchableOpacity onPress={() => setShowDrawer(true)}
                                  className="w-[90%] h-14 p-2 bg-slate-100 rounded-[32px] inline-flex justify-center items-center gap-2.5 mt-13" style={{
                    marginTop: scaleFont(50),
                }}>
                    <Text
                        className="text-center justify-start text-red-500 text-base font-bold font-['Roboto'] leading-snug" style={{fontSize: scaleFont(16)}}>Delete
                        Area
                    </Text>
                </TouchableOpacity>
            </View>

            <Drawer
                isOpen={showShareDrawer}
                size="none"
                anchor="bottom"
                isKeyboardDismissable={true}
                onClose={() => {
                    setShowShareDrawer(false);
                }}
            >
                <DrawerBackdrop className=""/>
                <DrawerContent className="rounded-t-lg pt-0 " style={{
                    borderTopLeftRadius: 24,
                    borderTopRightRadius: 24,
                }}>
                    <DrawerBody className="  bg-white pt-0 pb-0">
                        <View className="items-center justify-center">
                            <Box data-layer="Divider" className="Divider w-10 h-1.5 bg-gray-200 rounded-full "></Box>

                            <Text
                                className="text-center justify-center text-gray-900 text-base font-bold font-['Roboto'] mt-5"
                                style={{
                                    fontSize: scaleFont(16)
                                }}>Please
                                Select Member Permissions
                            </Text>


                            <View className="pb-6 ">
                                <TouchableOpacity onPress={() => setSelectDeal('1')}
                                    className="flex w-full flex-row items-center justify-between gap-2 mt-8 p-4 rounded-2xl" style={{
                                    backgroundColor: selectDeal==='1'?'#f9fafb':'#fff',
                                }}>
                                    <View>
                                        <Text
                                            className="justify-center text-gray-900  font-bold font-['Roboto']  "
                                            style={{
                                                fontSize: scaleFont(14)
                                            }}>
                                            Member
                                        </Text>
                                        <Text
                                            className="justify-center text-slate-500  font-normal font-['Roboto'] w-[267px] max-w-[267px] mt-1"
                                            style={{
                                                fontSize: scaleFont(14),
                                            }}>
                                            Can use smart devices in the scene
                                        </Text>
                                    </View>

                                    <View  className="mr-2">

                                        <View className="w-5 h-5">
                                            {selectDeal === '1' ? <SelectIcon/> : <NoSelectIcon/>}
                                        </View>
                                    </View>
                                </TouchableOpacity>

                                <TouchableOpacity
                                    onPress={() => setSelectDeal('2')}
                                    className="flex w-full flex-row items-center justify-between gap-2 mt-8 p-4  rounded-2xl " style={{
                                    backgroundColor: selectDeal==='2'?'#f9fafb':'#fff',
                                }}>
                                    <View>
                                        <Text
                                            className="justify-center text-gray-900  font-bold font-['Roboto']  "
                                            style={{
                                                fontSize: scaleFont(14),
                                            }}>
                                            Administrator
                                        </Text>
                                        <Text
                                            className="justify-center text-slate-500  font-normal font-['Roboto']  mt-1 max-w-[267px]"
                                            style={{
                                                fontSize: scaleFont(14),
                                            }}>
                                            In addition to using devices, you can bind
                                            and delete devices, add and remove
                                            members, modify member permissions,
                                            and manage scenes.
                                        </Text>
                                    </View>

                                    <View  className="mr-2">
                                        <View className="w-5 h-5">
                                            {selectDeal === '2' ? <SelectIcon/> : <NoSelectIcon/>}
                                        </View>
                                    </View>
                                </TouchableOpacity>
                            </View>


                            <TouchableOpacity onPress={() => handleShareConfirm()}
                                              className="w-[90%] h-14 p-2 bg-gray-900 rounded-[42px] inline-flex justify-center items-center gap-2.5"
                                              style={{
                                                  height: scaleFont(56),
                                                  marginTop: scaleFont(46)
                                              }}>
                                <Text
                                    className="text-center justify-start text-white text-base font-bold font-['Roboto'] leading-snug"
                                    style={{
                                        fontSize: scaleFont(16)
                                    }}>Confirm
                                </Text>
                            </TouchableOpacity>
                        </View>

                    </DrawerBody>
                </DrawerContent>
            </Drawer>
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
                <DrawerContent className="rounded-t-lg pt-0 pb-5 " style={{
                    borderTopLeftRadius: 24,
                    borderTopRightRadius: 24,
                }}>
                    <DrawerBody className="px-3  bg-white pt-0">
                        <View className="items-center justify-center">
                            <Box data-layer="Divider" className="Divider w-10 h-1.5 bg-gray-200 rounded-full "></Box>

                            <Text
                                className="text-center justify-center text-gray-900  font-bold font-['Roboto'] mt-5" style={{
                                fontSize: scaleFont(16)
                            }}>
                                Prompt
                            </Text>
                            <Text
                                className="text-center justify-start text-gray-900 text-sm font-normal font-['Roboto'] mt-7" style={{
                                fontSize: scaleFont(14),
                                marginTop: scaleFont(28)
                            }}>After deleting the scene, all previously set information
                                (including smart scenes) will be cleared. Are you
                                sure you want to delete the scene?
                            </Text>

                            <View className="flex w-full flex-row items-center justify-between gap-2 mt-10" style={{
                                marginTop: scaleFont(38)
                            }}>
                                <TouchableOpacity
                                    onPress={() => setShowDrawer(false)}
                                    className=" bg-slate-100 rounded-[48px]  items-center justify-center" style={{
                                    width: scaleFont(36, 4),
                                    height: scaleFont(11, 4)
                                }}>
                                    <Text
                                        className="justify-center text-gray-900  font-bold font-['Roboto'] " style={{
                                        fontSize: scaleFont(16)
                                    }}>
                                        Cancel
                                    </Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    onPress={() => handleDel()}
                                    className=" bg-slate-100 rounded-[48px]  items-center justify-center"
                                    style={{
                                        width: scaleFont(36, 4),
                                        height: scaleFont(11, 4)
                                    }}>
                                    <Text
                                        className="text-center justify-center text-red-500  font-bold font-['Roboto'] " style={{
                                        fontSize: scaleFont(16)
                                    }}>Delete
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
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        // backgroundColor: '#F9FAFB',
        borderRadius: scaleFont(20),
        paddingTop: scaleFont(14),
        paddingBottom: scaleFont(14),
        paddingLeft: scaleFont(16),
        paddingRight: scaleFont(16),
        marginBottom: scaleFont(12)
    },
    cardTitle: {
        fontSize: scaleFont(16),
        color: '#121A26'
    },
    cardDesc: {
        fontSize: scaleFont(12),
        color: '#64748B',
    },
    cardBox: {
        backgroundColor: '#f9fafb',
        borderRadius: scaleFont(20),
        paddingLeft: scaleFont(16),
        paddingRight: scaleFont(16),
    },
    cardTxtContainer: {
        paddingTop: scaleFont(16),
        paddingBottom: scaleFont(16)
    },
    cardLeftTxt: {
        fontWeight:600,
        fontSize: scaleFont(16),
        letterSpacing: scaleFont(0.2),
        color: '#121A26'
    },
    cardRightTxt: {
        fontSize: scaleFont(12),
        color: '#64748B'
    }
});