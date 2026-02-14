import React, {useCallback, useMemo, useRef} from 'react';
import {Box} from "@/components/ui/box";
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
} from 'react-native';
import {router} from "expo-router";
import ResultIcon from "@/assets/icons/ResultIcon";
import {scaleFont} from "@/styles/common";
import CustomNavBar from "@/components/common/NavBar";

const AccountCreatedScreen = () => {

    // 预计算尺寸，避免每次渲染重复计算
    const sizes = useMemo(() => ({
        icon: scaleFont(90),
        title: scaleFont(24),
        titleMarginTop: scaleFont(30),
        paragraph: scaleFont(14),
        paragraphMarginTop: scaleFont(10),
        buttonWidth: scaleFont(335),
        buttonFont: scaleFont(16),
    }), []);

    // 防重复点击
    const isNavigatingRef = useRef(false);
    const handleConfirm = useCallback(() => {
        if (isNavigatingRef.current) return;
        isNavigatingRef.current = true;
        router.replace('/auth/login');
    }, []);

    return (
        <Box className='h-full w-full bg-white'>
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
                showBorder={false}
                borderColor="#374151"
            />
            <ScrollView className="h-full w-full  pl-6 pr-6 pb-5">
                <Box className=" w-full h-full relative">
                    <Box className={'mt-[40px] w-[100%] h-[50vh] items-center justify-center'}>
                        <View className="w-[90px] h-[90px]" style={{ width: sizes.icon, height: sizes.icon }}>
                            <ResultIcon></ResultIcon>
                        </View>
                        <Text
                              className=" text-center justify-start text-gray-900 text-2xl font-bold font-['Roboto'] leading-7 mt-8"
                              style={{width:scaleFont(327), fontSize: sizes.title, marginTop: sizes.titleMarginTop }}>
                            Account created!
                        </Text>

                        <Text
                            className=" text-center justify-start text-slate-500  font-normal font-['Roboto']  mt-2 "
                            style={{width:scaleFont(327), marginTop: sizes.paragraphMarginTop, fontSize: sizes.paragraph }}>Your
                            account had beed created successfully.
                        </Text>
                        <Text
                            data-layer="Your account had beed created successfully. Please sign in to use your account and enjoy."
                            className=" text-center justify-start text-slate-500  font-normal font-['Roboto']  "
                            style={{width:scaleFont(327), fontSize: sizes.paragraph }}>
                            Please sign in to use your account and enjoy.
                        </Text>
                    </Box>
                </Box>

            </ScrollView>
            <View
                className="absolute bottom-8 left-0 w-full items-center justify-center">
                <TouchableOpacity
                    onPress={handleConfirm}
                    className="w-[90%] h-14 p-2 bg-gray-900 rounded-[32px] inline-flex justify-center items-center gap-2.5"
                    style={{
                        height: scaleFont(56)
                    }}
                >
                    <Text
                        className="text-center justify-start text-white text-base font-bold font-['Roboto'] "
                        style={{
                            fontSize: scaleFont(16)
                        }}
                    >
                        Confirm
                    </Text>
                </TouchableOpacity>
            </View>
        </Box>
    );
};

const styles = StyleSheet.create({
    buttonDynamicWidth: {
        // 提供一个可组合的样式占位，便于与动态宽度合并
    },
});

export default AccountCreatedScreen;
