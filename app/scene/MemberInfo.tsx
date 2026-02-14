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
import {router, useLocalSearchParams} from "expo-router";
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
    invitedBy?: string;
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
    // 获取路由参数
    const params = useLocalSearchParams();
    const memberId = params.memberId as string;

    // 状态管理
    const [isEnabled, setIsEnabled] = useState(false);
    const [showShareDrawer, setShowShareDrawer] = useState(false);
    const [selectDeal, setSelectDeal] = useState('1');
    const [showDrawer, setShowDrawer] = useState(false);
    const [showManage, setShowManage] = useState(false);
    const [showAddDrawer, setShowAddDrawer] = useState(false);
    const [loading, setLoading] = useState(false);
    const [noteText, setNoteText] = useState('');
    
    // 数据状态
    const [member, setMember] = useState<Member | null>(null);
    const [sceneInfo, setSceneInfo] = useState<SceneInfo | null>(null);

    // 数据加载
    useEffect(() => {
        loadMemberData();
    }, [memberId]);

    const loadMemberData = async () => {
        setLoading(true);
        try {
            // 模拟API调用获取成员数据
            // 这里应该根据memberId获取具体的成员信息
            const mockMember: Member = {
                id: memberId || '1',
                name: 'Handsome guy',
                email: 'handsome@example.com',
                role: 'member',
                joinDate: '2025-08-01',
                note: 'Not set',
                isOnline: true,
                invitedBy: 'hid92356590'
            };
            
            const mockSceneInfo: SceneInfo = {
                id: '1',
                name: 'VIZZl0 Group',
                location: 'No. 3733 Baishi Road',
                roomCount: 6,
                deviceCount: 2,
                management: '4mps',
                creator: 'hid92356590'
            };
            
            setMember(mockMember);
            setSceneInfo(mockSceneInfo);
            setNoteText(mockMember.note || '');
            setSelectDeal(mockMember.role === 'admin' ? '2' : '1');
        } catch (error) {
            console.error('加载成员数据失败:', error);
            Alert.alert('错误', '加载数据失败，请重试');
        } finally {
            setLoading(false);
        }
    };

    // 使用防抖优化处理函数
    const handleConfirm = useCallback(debounce(async () => {
        if (!member) return;
        
        setLoading(true);
        try {
            // 这里可以添加API调用来更新成员备注
            // await updateMemberNote(member.id, noteText);
            setMember(prevMember => prevMember ? {...prevMember, note: noteText} : null);
            setShowAddDrawer(false);
            Alert.alert('成功', '备注已更新');
        } catch (error) {
            console.error('更新备注失败:', error);
            Alert.alert('错误', '更新失败，请重试');
        } finally {
            setLoading(false);
        }
    }, 300), [member, noteText]);

    const handleDel = useCallback(debounce(async () => {
        if (!member) return;
        
        setLoading(true);
        try {
            // 这里可以添加API调用来删除成员
            // await deleteMember(member.id);
            setShowDrawer(false);
            Alert.alert('成功', '成员已删除');
            router.back();
        } catch (error) {
            console.error('删除成员失败:', error);
            Alert.alert('错误', '删除失败，请重试');
        } finally {
            setLoading(false);
        }
    }, 300), [member]);

    const handleShareConfirm = useCallback(debounce(async () => {
        if (!member) return;
        
        setLoading(true);
        try {
            // 这里可以添加API调用来更新成员权限
            const newRole = selectDeal === '2' ? 'admin' : 'member';
            // await updateMemberRole(member.id, newRole);
            setMember(prevMember => prevMember ? {...prevMember, role: newRole} : null);
            setShowShareDrawer(false);
            Alert.alert('成功', '成员权限已更新');
        } catch (error) {
            console.error('更新权限失败:', error);
            Alert.alert('错误', '更新失败，请重试');
        } finally {
            setLoading(false);
        }
    }, 300), [member, selectDeal]);

    // 使用节流优化刷新操作
    const handleRefresh = useCallback(throttle(() => {
        loadMemberData();
    }, 1000), []);

    return (
        <View className="h-full w-full relative">
            <CustomNavBar
                centerConfig={{
                    type: 'title',
                    title: 'Member Information',
                }}
                backgroundColor="#fff"
                titleStyle={{ color: '#000' }}

                leftConfig={ {
                    show: true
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
                {loading && !member ? (
                    <View className="flex-1 items-center justify-center" style={{ paddingTop: scaleFont(100) }}>
                        <Text style={{ fontSize: scaleFont(16), color: '#64748B' }}>加载中...</Text>
                    </View>
                ) : member ? (
                    <View className="relative h-full " style={{
                        paddingLeft: scaleFont(20),
                        paddingRight: scaleFont(20),
                        paddingTop: scaleFont(16),
                    }}>

                        <Box className="flex-row items-center relative" style={{
                            gap: scaleFont(20),
                        }}>
                            <Image size="none" source={require('@/assets/images/temp/avatar.png')} alt="image"
                                   className="w-[50px] h-[50px]"></Image>

                            <View className=" ">
                                <View  className="flex-row items-center gap-1">
                                    <Text data-layer="VIZZlO Group"
                                          className="VizzloGroup justify-start text-gray-900  font-bold font-['Roboto'] leading-snug tracking-tight" style={{
                                              fontSize: scaleFont(20)
                                    }}>
                                        Scene permissions
                                    </Text>

                                </View>

                                <Text
                                    className="justify-center text-slate-500  font-normal font-['Roboto'] leading-tight tracking-tight " style={{
                                        fontSize: scaleFont(14)
                                }}>
                                    Invited to scene by {member.invitedBy} on
                                </Text>
                                <Text
                                    className="justify-center text-slate-500  font-normal font-['Roboto'] leading-tight tracking-tight " style={{
                                        fontSize: scaleFont(14)
                                }}>
                                    {member.joinDate}
                                </Text>
                            </View>


                        </Box>

                        <View style={styles.cardBox}>
                            <TouchableOpacity  className="flex-row justify-between" style={styles.cardTxtContainer}>
                                <Text className="" style={styles.cardLeftTxt}>Nickname</Text>
                                <View className="flex-row items-center">
                                    <Text style={styles.cardRightTxt}>{member.name}</Text>
                                    <View style={{
                                        width: scaleFont(16),
                                        height: scaleFont(16),
                                    }}>
                                        <RightIcon/>
                                    </View>
                                </View>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => setShowAddDrawer(true)} className="flex-row justify-between" style={styles.cardTxtContainer}>
                                <Text className="" style={styles.cardLeftTxt}>Note</Text>
                                <View className="flex-row items-center">
                                    <Text style={styles.cardRightTxt}>{member.note || 'Not set'}</Text>
                                    <View style={{
                                        width: scaleFont(16),
                                        height: scaleFont(16),
                                    }}>
                                        <RightIcon/>
                                    </View>
                                </View>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => setShowShareDrawer(true)} className="flex-row justify-between" style={styles.cardTxtContainer}>
                                <Text className="" style={styles.cardLeftTxt}>Scene Permissions</Text>
                                <View className="flex-row items-center">
                                    <Text style={styles.cardRightTxt}>
                                        {member.role === 'creator' ? 'Creator' : 
                                         member.role === 'admin' ? 'Administrator' : 'Member'}
                                    </Text>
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
                ) : (
                    <View className="flex-1 items-center justify-center" style={{ paddingTop: scaleFont(100) }}>
                        <Text style={{ fontSize: scaleFont(16), color: '#64748B' }}>成员信息加载失败</Text>
                    </View>
                )}
            </ScrollView>
            {member && member.role !== 'creator' && (
                <View className="absolute w-full bottom-8 items-center justify-center">
                    <TouchableOpacity onPress={() => setShowDrawer(true)}
                                      className="w-[90%] h-14 p-2 bg-slate-100 rounded-[32px] inline-flex justify-center items-center gap-2.5 mt-13" style={{
                        marginTop: scaleFont(50),
                    }}>
                        <Text
                            className="text-center justify-start text-red-500 text-base font-bold font-['Roboto'] leading-snug" style={{fontSize: scaleFont(16)}}>
                            Remove Member
                        </Text>
                    </TouchableOpacity>
                </View>
            )}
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
                                <TouchableOpacity 
                                    onPress={() => member?.role !== 'creator' && setSelectDeal('1')}
                                    className="flex w-full flex-row items-center justify-between gap-2 mt-8 p-4 rounded-2xl" 
                                    style={{
                                        backgroundColor: selectDeal==='1'?'#f9fafb':'#fff',
                                        opacity: member?.role === 'creator' ? 0.5 : 1
                                    }}
                                    disabled={member?.role === 'creator'}
                                >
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
                                    onPress={() => member?.role !== 'creator' && setSelectDeal('2')}
                                    className="flex w-full flex-row items-center justify-between gap-2 mt-8 p-4 rounded-2xl " 
                                    style={{
                                        backgroundColor: selectDeal==='2'?'#f9fafb':'#fff',
                                        opacity: member?.role === 'creator' ? 0.5 : 1
                                    }}
                                    disabled={member?.role === 'creator'}
                                >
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
                                
                                {member?.role === 'creator' && (
                                    <Text style={{
                                        fontSize: scaleFont(12),
                                        color: '#64748B',
                                        textAlign: 'center',
                                        marginTop: scaleFont(16)
                                    }}>
                                        Creator's permissions cannot be modified
                                    </Text>
                                )}
                            </View>


                            <TouchableOpacity 
                                onPress={() => member?.role !== 'creator' && handleShareConfirm()}
                                className="w-[90%] h-14 p-2 bg-gray-900 rounded-[42px] inline-flex justify-center items-center gap-2.5"
                                style={{
                                    height: scaleFont(56),
                                    marginTop: scaleFont(46),
                                    opacity: member?.role === 'creator' ? 0.5 : 1
                                }}
                                disabled={member?.role === 'creator' || loading}
                            >
                                <Text
                                    className="text-center justify-start text-white text-base font-bold font-['Roboto'] leading-snug"
                                    style={{
                                        fontSize: scaleFont(16)
                                    }}>
                                    {loading ? 'Updating...' : 'Confirm'}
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
                                Remove
                            </Text>
                            <Text
                                className="text-center justify-start text-gray-900 text-sm font-normal font-['Roboto'] mt-7" style={{
                                fontSize: scaleFont(14),
                                marginTop: scaleFont(28)
                            }}>Are you sure you want to remove "{member?.name || 'this member'}"
                                from the scene?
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
                                        height: scaleFont(11, 4),
                                        opacity: loading ? 0.5 : 1
                                    }}
                                    disabled={loading}
                                >
                                    <Text
                                        className="text-center justify-center text-red-500  font-bold font-['Roboto'] " style={{
                                        fontSize: scaleFont(16)
                                    }}>
                                        {loading ? 'Removing...' : 'Remove'}
                                    </Text>
                                </TouchableOpacity>
                            </View>

                        </View>

                    </DrawerBody>
                </DrawerContent>
            </Drawer>
            <Drawer
                isOpen={showAddDrawer}
                size="none"
                anchor="bottom"
                isKeyboardDismissable={true}
                onClose={() => {
                    setShowAddDrawer(false);
                }}
            >
                <DrawerBackdrop className=""/>
                <DrawerContent className="rounded-t-lg pt-0 " style={{
                    borderTopLeftRadius: 24,
                    borderTopRightRadius: 24,
                }}>
                    <DrawerBody className="px-3  bg-white pt-0 pb-0">
                        <View className="items-center justify-center">
                            <Box data-layer="Divider" className="Divider w-10 h-1.5 bg-gray-200 rounded-full "></Box>

                            <Text
                                className="text-center justify-center text-gray-900 text-base  font-['Roboto'] font-bold mt-5"
                                style={{
                                    fontSize: scaleFont(16)
                                }}>
                                Set Members' Notes
                            </Text>

                            <View className=" w-full" style={{
                                marginTop: scaleFont(18)
                            }}>
                                <Input
                                    className="w-full relative bg-gray-50 rounded-[73px] border-0 overflow-hidden"
                                    variant="outline"
                                    size="md"
                                    isDisabled={loading}
                                    isReadOnly={false}
                                    style={{
                                        height: scaleFont(48),
                                        paddingLeft: scaleFont(20)
                                    }}
                                >
                                    <InputField
                                        className=" justify-start text-gray-900 text-sm font-normal font-['Roboto'] rounded-[73px]"
                                        placeholderClassName="justify-start text-slate-400 text-sm font-normal font-['Roboto']"
                                        placeholder="Please enter note"
                                        value={noteText}
                                        onChangeText={setNoteText}
                                        style={{
                                            fontSize: scaleFont(14),
                                        }}
                                    />
                                </Input>
                            </View>

                            <View className="flex w-full flex-row items-center justify-between gap-2 mt-8 " style={{
                                marginTop: scaleFont(55)
                            }}>
                                <TouchableOpacity onPress={()=>setShowAddDrawer(false)}
                                                  className="w-36 h-11 relative bg-slate-100 rounded-[48px]  items-center justify-center"
                                                  style={{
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
                                    className="w-36 h-11 relative bg-gray-900 rounded-[48px] items-center justify-center"
                                    style={{
                                        width: scaleFont(36, 4),
                                        height: scaleFont(11, 4),
                                        opacity: loading ? 0.5 : 1
                                    }}
                                    onPress={handleConfirm}
                                    disabled={loading}
                                >
                                    <Text
                                        className="text-center justify-center text-white font-bold font-['Roboto']"
                                        style={{
                                            fontSize: scaleFont(16)
                                        }}>
                                        {loading ? 'Saving...' : 'Confirm'}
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
        backgroundColor: '#F9FAFB',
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
        marginTop: scaleFont(26),
    },
    cardTxtContainer: {
        paddingTop: scaleFont(16),
        paddingBottom: scaleFont(16)
    },
    cardLeftTxt: {
        fontWeight:500,
        fontSize: scaleFont(16),
        color: '#121A26',
        letterSpacing: scaleFont(0.2)
    },
    cardRightTxt: {
        fontSize: scaleFont(12),
        color: '#64748B'
    }
});