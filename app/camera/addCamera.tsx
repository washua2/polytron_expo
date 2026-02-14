import React, {useState, useCallback} from 'react';
import {Box} from "@/components/ui/box";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ScrollView, Platform, SafeAreaView, KeyboardAvoidingView,
} from 'react-native';
import {Image} from "@/components/ui/image";
import {Button} from "@/components/ui/button";
import {router} from "expo-router";
import {Input, InputField, InputIcon, InputSlot} from "@/components/ui/input";
import {EyeIcon, EyeOffIcon} from "@/components/ui/icon";
import BackIcon from "@/assets/icons/BackIcon";
import {scaleFont} from "@/styles/common";
import CopyBtn from "@/assets/images/common/CopyBtn";
import Constants from "expo-constants";
import CustomNavBar from "@/components/common/NavBar";
import {debounce, throttle} from "@/utils/debounceThrottle";

const FormLabel = ({txt}: { txt: string }) => {
    return (
        <Text
            className="self-stretch justify-start text-gray-900  font-['Roboto'] font-bold"
            style={styles.formLabel}>
            {txt}
        </Text>
    );
}

const VerifyCode = () => {
    // 表单状态管理
    const [formData, setFormData] = useState({
        ipAddress: '',
        location: '',
        transferProtocol: '',
        port: '',
        username: '',
        password: '',
        subGroupTitle: '',
        streamUrl: '',
        live3dUrl: ''
    });

    // 防抖处理输入变化
    const debouncedInputChange = useCallback(
        debounce((field: string, value: string) => {
            setFormData(prev => ({
                ...prev,
                [field]: value
            }));
        }, 300),
        []
    );

    // 处理输入变化
    const handleInputChange = (field: string, value: string) => {
        debouncedInputChange(field, value);
    };

    // 节流处理确认按钮点击
    const throttledConfirm = useCallback(
        throttle(() => {
            console.log('提交表单数据:', formData);
            router.push('/device/connectDevice');
        }, 1000),
        [formData]
    );

    // 节流处理取消按钮点击
    const throttledCancel = useCallback(
        throttle(() => {
            console.log('取消操作');
            router.back();
        }, 1000),
        []
    );

    // 确认按钮点击
    const handleConfirm = () => {
        throttledConfirm();
    };

    // 取消按钮点击
    const handleCancel = () => {
        throttledCancel();
    };

    return (
        <>

            <CustomNavBar
                centerConfig={{
                    type: 'title',
                    title: 'Add Camera Manually',
                }}
                backgroundColor="#fff"
                titleStyle={{color: '#000'}}

                leftConfig={{
                    show: true
                }}
                showBorder={false}
                borderColor="#374151"
            />

            <ScrollView className=' bg-white' showsVerticalScrollIndicator={false}
                        showsHorizontalScrollIndicator={false}>
                <KeyboardAvoidingView
                    className=" w-full"
                    style={{
                        backgroundColor: '#fff',
                    }}
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 100}
                >
                    <ScrollView
                        showsVerticalScrollIndicator={false}
                        keyboardShouldPersistTaps="handled"
                        keyboardDismissMode="on-drag"
                        showsHorizontalScrollIndicator={false}
                        className="w-full bg-white pl-6 pr-6"
                    >
                        <View className="mt-4">
                            <FormLabel txt="IP Address"/>
                            <Input
                                className="h-12 relative  rounded-2xl mt-3 border-0"
                                style={styles.inputContainer}
                                variant="outline"
                                size="md"
                                isDisabled={false}
                                isReadOnly={false}
                            >
                                <InputField
                                    className="1681100 justify-start text-gray-900 text-sm font-normal font-['Roboto'] "
                                    placeholderClassName="EnterTheIpAddress justify-start text-slate-400 text-sm font-normal font-['Roboto']"
                                    style={styles.inputField}
                                    placeholder="Enter the IP address"
                                    value={formData.ipAddress}
                                    onChangeText={(value) => handleInputChange('ipAddress', value)}
                                />
                            </Input>
                        </View>
                        <View className="mt-4">
                            <FormLabel txt="Location"/>
                            <Input
                                className="h-12 relative  rounded-2xl  mt-3 border-0"
                                style={styles.inputContainer}
                                variant="outline"
                                size="md"
                                isDisabled={false}
                                isReadOnly={false}
                            >
                                <InputField
                                    className="1681100 justify-start text-gray-900 text-sm font-normal font-['Roboto'] "
                                    placeholderClassName="EnterTheIpAddress justify-start text-slate-400 text-sm font-normal font-['Roboto']"
                                    style={styles.inputField}
                                    placeholder="Enter the location"
                                    value={formData.location}
                                    onChangeText={(value) => handleInputChange('ipAddress', value)}
                                />
                            </Input>
                        </View>
                        <View className="mt-4 flex-row gap-4">
                            <View className="flex-1">
                                <FormLabel txt="Transfer Protocol"/>
                                <Input
                                    className="  h-12 relative  rounded-2xl    outline-1 outline-offset-[-1px] mt-3 border-0"
                                    variant="outline"
                                    size="md"
                                    style={styles.inputContainer}
                                    isDisabled={false}
                                    isReadOnly={false}
                                >
                                    <InputField
                                        className=" justify-start text-gray-900 text-sm font-normal font-['Roboto'] leading-tight"
                                        placeholderClassName="EnterTheIpAddress justify-start text-slate-400 text-sm font-normal font-['Roboto'] leading-tight"
                                        placeholder=""
                                        style={styles.inputField}
                                        value={formData.transferProtocol}
                                        onChangeText={(value) => handleInputChange('transferProtocol', value)}
                                    />
                                </Input>
                            </View>
                            <View className="flex-1">
                                <FormLabel txt="Port"/>
                                <Input
                                    className="  h-12 relative  rounded-2xl    outline-1 outline-offset-[-1px] mt-3 border-0"
                                    variant="outline"
                                    size="md"
                                    style={styles.inputContainer}
                                    isDisabled={false}
                                    isReadOnly={false}
                                >
                                    <InputField
                                        className=" justify-start text-gray-900 text-sm font-normal font-['Roboto'] leading-tight"
                                        placeholderClassName="EnterTheIpAddress justify-start text-slate-400 text-sm font-normal font-['Roboto'] leading-tight"
                                        placeholder=""
                                        style={styles.inputField}
                                        value={formData.port}
                                        onChangeText={(value) => handleInputChange('port', value)}
                                    />
                                </Input>
                            </View>
                        </View>
                        <View className="mt-4">
                            <FormLabel txt="Camera Username"/>
                            <Input
                                className="Frame6  h-12 relative  rounded-2xl    outline-1 outline-offset-[-1px] mt-3 border-0"
                                variant="outline"
                                size="md"
                                style={styles.inputContainer}
                                isDisabled={false}
                                isReadOnly={false}
                            >
                                <InputField
                                    className="1681100 justify-start text-gray-900 text-sm font-normal font-['Roboto'] leading-tight"
                                    placeholderClassName="EnterTheIpAddress justify-start text-slate-400 text-sm font-normal font-['Roboto'] leading-tight"
                                    placeholder="Enter the username"
                                    style={styles.inputField}
                                    value={formData.username}
                                    onChangeText={(value) => handleInputChange('username', value)}
                                />
                            </Input>
                        </View>
                        <View className="mt-4">
                            <FormLabel txt="Password"/>
                            <Input
                                className="Frame6  h-12 relative  rounded-2xl    outline-1 outline-offset-[-1px] mt-3 border-0"
                                variant="outline"
                                size="md"
                                style={styles.inputContainer}
                                isDisabled={false}
                                isReadOnly={false}
                            >
                                <InputField
                                    className="1681100 justify-start text-gray-900 text-sm font-normal font-['Roboto'] leading-tight"
                                    placeholderClassName="EnterTheIpAddress justify-start text-slate-400 text-sm font-normal font-['Roboto'] leading-tight"
                                    placeholder="Enter the password"
                                    style={styles.inputField}
                                    value={formData.password}
                                    onChangeText={(value) => handleInputChange('password', value)}
                                />
                            </Input>
                        </View>
                        <View className="mt-4">
                            <FormLabel txt="Sub Group Title"/>
                            <Input
                                className="Frame6  h-12 relative  rounded-2xl    outline-1 outline-offset-[-1px] mt-3 border-0"
                                variant="outline"
                                size="md"
                                style={styles.inputContainer}
                                isDisabled={false}
                                isReadOnly={false}
                            >
                                <InputField
                                    className="1681100 justify-start text-gray-900 text-sm font-normal font-['Roboto'] leading-tight"
                                    placeholderClassName="EnterTheIpAddress justify-start text-slate-400 text-sm font-normal font-['Roboto'] leading-tight"
                                    placeholder=""
                                    style={styles.inputField}
                                    value={formData.subGroupTitle}
                                    onChangeText={(value) => handleInputChange('subGroupTitle', value)}
                                />
                            </Input>
                        </View>
                        <View className="mt-4">
                            <FormLabel txt="Stream URL"/>
                            <Input
                                className="  h-12 relative  rounded-2xl    outline-1 outline-offset-[-1px] mt-3 border-0"
                                variant="outline"
                                size="md"
                                style={styles.inputContainer}
                                isDisabled={false}
                                isReadOnly={false}
                            >
                                <InputField
                                    className="1681100 justify-start text-gray-900 text-sm font-normal font-['Roboto'] leading-tight"
                                    placeholderClassName="EnterTheIpAddress justify-start text-slate-400 text-sm font-normal font-['Roboto'] leading-tight"
                                    placeholder="Please enter the address"
                                    style={styles.inputField}
                                    value={formData.streamUrl}
                                    onChangeText={(value) => handleInputChange('streamUrl', value)}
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
                        <View className="mt-4">
                            <FormLabel txt="Live 3D URL"/>

                            <Input
                                className="Frame6  h-12 relative  rounded-2xl    outline-1 outline-offset-[-1px] mt-3 border-0"
                                variant="outline"
                                size="md"
                                style={styles.inputContainer}
                                isDisabled={false}
                                isReadOnly={false}
                            >
                                <InputField
                                    className="1681100 justify-start text-gray-900 text-sm font-normal font-['Roboto'] leading-tight"
                                    placeholderClassName="EnterTheIpAddress justify-start text-slate-400 text-sm font-normal font-['Roboto'] leading-tight"
                                    placeholder="Please enter the address"
                                    style={styles.inputField}
                                    value={formData.live3dUrl}
                                    onChangeText={(value) => handleInputChange('live3dUrl', value)}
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
                        <View className="flex-row items-center justify-center w-[100%] gap-4 pb-8 " style={{
                            marginTop: scaleFont(30)
                        }}>
                            <TouchableOpacity 
                                onPress={handleCancel}
                                data-layer="Button"
                                className="Button w-[36vw] h-11  bg-slate-100 rounded-[48px]  items-center justify-center"
                                style={{
                                    width: scaleFont(36, 4),
                                    height: scaleFont(11, 4),
                                }}>
                                <Text data-layer="Cancel"
                                      className="Cancel  justify-center text-gray-900 text-base font-bold font-['Roboto'] "
                                      style={{
                                          fontSize: scaleFont(16)
                                      }}>Cancel
                                </Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                onPress={() => handleConfirm()}
                                className=" w-[36vw] h-11 relative bg-gray-900 rounded-[48px] items-center justify-center"
                                style={{
                                    width: scaleFont(36, 4),
                                    height: scaleFont(11, 4),
                                }}>
                                <Text
                                    className=" text-center justify-center text-base-primary-foreground text-white font-bold font-['Roboto'] "
                                    style={{
                                        fontSize: scaleFont(16)
                                    }}>
                                    Add Camera
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </ScrollView>
                </KeyboardAvoidingView>


            </ScrollView>


        </>

    );
};

export default VerifyCode;


const styles = StyleSheet.create({
    formLabel: {
        fontSize: scaleFont(14)
    },
    inputContainer: {
        height: scaleFont(48),
        backgroundColor: '#F9FAFB',
        // backgroundColor: 'red',

    },
    inputField: {
        fontSize: scaleFont(14)
    }
});

