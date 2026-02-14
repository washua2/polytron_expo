import React, {useState} from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    Platform, Alert, KeyboardAvoidingView
} from 'react-native';
import {Image} from "@/components/ui/image";
import {router} from "expo-router";
import DefAvatar from "@/assets/images/profile/DefAvatar";
import CameraIcon from "@/assets/images/profile/CameraIcon";
import Sex1 from "@/assets/images/profile/Sex1";
import Sex1a from "@/assets/images/profile/Sex1a";
import Sex0 from "@/assets/images/profile/Sex0";
import Sex0a from "@/assets/images/profile/Sex0a";
import {scaleFont} from "@/styles/common";
import {back} from "@/utils";
import {Input, InputField} from "@/components/ui/input";
import * as ImagePicker from "expo-image-picker";
import {manipulateAsync, SaveFormat} from "expo-image-manipulator";
import CustomNavBar from "@/components/common/NavBar";
import {Bell} from "lucide-react-native";
import {useToast, Toast, ToastTitle} from "@/components/ui/toast";


const FormLabel = ({txt}: { txt: string }) => {
    return (
        <Text
            className="self-stretch justify-start text-gray-900  font-['Roboto'] font-bold"
            style={styles.formLabel}>
            {txt}
        </Text>
    );
}
export default function PageView() {

    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [country, setCountry] = useState('');
    const [sex, setSex] = useState(1);
    const [userAvatar, setUserAvatar] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [usernameError, setUsernameError] = useState('');
    const [emailError, setEmailError] = useState('');
    const [countryError, setCountryError] = useState('');
    const toast = useToast();

    const validateEmail = (val: string) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(val);
    };

    const validateForm = () => {
        let valid = true;
        if (!username || username.trim().length < 2) {
            setUsernameError('Username must be at least 2 characters');
            valid = false;
        } else {
            setUsernameError('');
        }
        if (!email) {
            setEmailError('Email is required');
            valid = false;
        } else if (!validateEmail(email)) {
            setEmailError('Please enter a valid email address');
            valid = false;
        } else {
            setEmailError('');
        }
        if (!country) {
            setCountryError('Country/Region is required');
            valid = false;
        } else {
            setCountryError('');
        }
        return valid;
    };

    const showToast = (message: string, type: 'success' | 'error' = 'success') => {
        toast.show({
            placement: 'top',
            render: ({id}) => (
                <Toast nativeID={id} variant="accent" action={type}>
                    <ToastTitle>{message}</ToastTitle>
                </Toast>
            )
        });
    };

    // 保存按钮点击
    const handleSave = async () => {
        if (loading) return;
        setUsernameError('');
        setEmailError('');
        setCountryError('');
        if (!validateForm()) return;

        try {
            setLoading(true);
            // 仅交互：模拟保存
            setTimeout(() => {
                showToast('Profile saved successfully', 'success');
                setTimeout(() => {
                    back();
                }, 400);
            }, 300);
        } finally {
            setTimeout(() => setLoading(false), 600);
        }
    };
    const pickImage = async () => {
        const {status} = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
            Alert.alert('需要相册权限');
            return;
        }

        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [4, 3],
            quality: 0.7,
        });

        if (!result.canceled) {
            // 压缩图片
            const compressedImage = await manipulateAsync(
                result.assets[0].uri,
                [{resize: {width: 800}}],
                {compress: 0.7, format: SaveFormat.JPEG}
            );
            setUserAvatar(compressedImage.uri);
        }
    };

    return (
        <View className="h-full w-full bg-white">
            <CustomNavBar
                centerConfig={{
                    type: 'title',
                    title: 'Profile Edit',
                }}
                backgroundColor="#fff"
                titleStyle={{ color: '#000' }}

                leftConfig={ {
                    show: true
                }}
                showBorder={false}
                borderColor="#374151"
            />
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{
                    flex: 1,
                }}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 100}
            >
                <ScrollView className="h-full w-full bg-white pb-5" showsVerticalScrollIndicator={false}
                            showsHorizontalScrollIndicator={false}>
                    <View className="relative" style={{
                        marginBottom: scaleFont(120)
                    }}>


                        <TouchableOpacity onPress={pickImage} className="flex-row items-center justify-center" style={{
                            marginTop: scaleFont(16),
                            marginBottom: scaleFont(16)
                        }}>
                            <View style={{
                                width: scaleFont(100),
                                height: scaleFont(100)
                            }}>
                                {
                                    userAvatar ? <Image source={{uri: userAvatar}}
                                                        className="absolute w-full h-full rounded-full"></Image> :
                                        <DefAvatar/>
                                }

                                <View className="absolute " style={{
                                    width: scaleFont(24),
                                    height: scaleFont(24),
                                    right: scaleFont(4),
                                    bottom: scaleFont(4)
                                }}>
                                    <CameraIcon/>
                                </View>
                            </View>
                        </TouchableOpacity>

                        <View style={{
                            paddingLeft: scaleFont(20),
                            paddingRight: scaleFont(20)
                        }}>
                            <View className="" style={{
                                marginTop: scaleFont(24)
                            }}>
                                <FormLabel txt="Username"/>
                                <Input
                                    className="h-12 relative  rounded-2xl   mt-3 border-0"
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
                                        placeholder="Please enter your username"
                                        value={username}
                                        onChangeText={(v)=>{
                                            setUsername(v);
                                            if (usernameError) setUsernameError('');
                                        }}
                                    />
                                </Input>
                                {usernameError ? (
                                    <Text className="text-red-500 mt-2" style={{fontSize: scaleFont(12)}}>{usernameError}</Text>
                                ) : null}
                            </View>
                            <View className="mt-6">
                                <FormLabel txt="Gender"/>

                                <View className="flex-row items-center justify-between" style={{
                                    gap: scaleFont(24)
                                }}>
                                    <TouchableOpacity onPress={() => setSex(1)}
                                                      className="flex-1 flex-row items-center justify-center   relative bg-gray-50 rounded-xl "
                                                      style={{
                                                          marginTop: scaleFont(12),
                                                          height: scaleFont(48),
                                                          borderColor: sex == 1 ? "#0066FF" : '#94A3B8',
                                                          borderWidth: sex == 1 ? 1 : 0
                                                      }}>
                                        <View style={{
                                            width: scaleFont(22),
                                            height: scaleFont(22),
                                            marginRight: scaleFont(12)
                                        }}>
                                            {
                                                sex == 1 ? <Sex1a/> : <Sex1/>
                                            }

                                        </View>
                                        <Text
                                            className="justify-start text-slate-400 text-sm font-normal font-['Roboto'] leading-tight tracking-tight"
                                            style={{
                                                fontSize: scaleFont(14),
                                                color: sex == 1 ? "#0066FF" : '#94A3B8'
                                            }}>Male
                                        </Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity onPress={() => setSex(2)}
                                                      className="flex-1 flex-row items-center justify-center  relative bg-gray-50 rounded-xl "
                                                      style={{
                                                          marginTop: scaleFont(12),
                                                          height: scaleFont(48),
                                                          borderColor: sex == 2 ? "#0066FF" : '#94A3B8',
                                                          borderWidth: sex == 2 ? 1 : 0
                                                      }}>
                                        <View style={{
                                            width: scaleFont(22),
                                            height: scaleFont(22),
                                            marginRight: scaleFont(12)
                                        }}>
                                            {
                                                sex == 2 ? <Sex0a/> : <Sex0/>
                                            }
                                        </View>
                                        <Text
                                            className="justify-start text-slate-400 text-sm font-normal font-['Roboto'] leading-tight tracking-tight"
                                            style={{
                                                fontSize: scaleFont(14),
                                                color: sex == 2 ? "#0066FF" : '#94A3B8'
                                            }}>
                                            Female
                                        </Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                            <View className="mt-6">
                                <FormLabel txt="Email"/>
                                <Input
                                    className="h-12 relative  rounded-2xl   mt-3 border-0"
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
                                        placeholder="Please enter your email"
                                        value={email}
                                        onChangeText={(v)=>{
                                            setEmail(v);
                                            if (emailError) setEmailError('');
                                        }}
                                    />
                                </Input>
                                {emailError ? (
                                    <Text className="text-red-500 mt-2" style={{fontSize: scaleFont(12)}}>{emailError}</Text>
                                ) : null}
                            </View>


                            <View className="mt-6">
                                <FormLabel txt="Country/Region"/>
                                <Input
                                    className="h-12 relative  rounded-2xl   mt-3 border-0"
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
                                        placeholder="Please select your country"
                                        value={country}
                                        onChangeText={(v)=>{
                                            setCountry(v);
                                            if (countryError) setCountryError('');
                                        }}
                                    />

                                </Input>
                                {countryError ? (
                                    <Text className="text-red-500 mt-2" style={{fontSize: scaleFont(12)}}>{countryError}</Text>
                                ) : null}
                            </View>

                        </View>


                    </View>
                </ScrollView>
            </KeyboardAvoidingView>

            <View className="absolute bottom-8 left-0 w-full items-center justify-center">
                <TouchableOpacity onPress={handleSave} disabled={loading}
                                  className="w-[90%] h-14 relative bg-gray-900 rounded-[32px] items-center justify-center"
                                  style={{
                                      height: scaleFont(56)
                                  }}>
                    <Text
                        className=" text-center  text-white font-bold font-['Roboto'] leading-snug"
                        style={{
                            fontSize: scaleFont(16)
                        }}>{loading ? 'Saving...' : 'Save Changes'}
                    </Text>
                </TouchableOpacity>
            </View>

        </View>

    );
};


const styles = StyleSheet.create({
    headerTitle: {
        fontSize: scaleFont(18),
        color: '#121A26'
    },
    formLabel: {
        fontSize: scaleFont(14),
        fontWeight: "bold"
    },
    inputContainer: {
        height: scaleFont(48),
        backgroundColor: '#F9FAFB',

    },
    inputField: {
        fontSize: scaleFont(14),
    }
});
