import {GluestackUIProvider} from '@/components/ui/gluestack-ui-provider';
import '@/global.css';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import {
    DarkTheme,
    DefaultTheme,
    ThemeProvider,
} from '@react-navigation/native';
import {useFonts} from 'expo-font';
import React, {useEffect, useState} from 'react';
import {useColorScheme} from '@/components/useColorScheme';
import { Slot,Stack, useRouter, useSegments,usePathname } from 'expo-router';
// import {Fab, FabIcon} from '@/components/ui/fab';
// import {MoonIcon, SunIcon} from '@/components/ui/icon';
import {AppProvider, useAppContext} from '@/context/AppContext';
import {ActivityIndicator, Platform, View} from 'react-native';
import {CommonStyles} from "@/styles/common";
import {SvgXml} from "react-native-svg";
import CustomNavBar from '@/components/common/NavBar';
import { StatusBar } from 'expo-status-bar';
import '@/i18n';
import {
  Roboto_100Thin,
  Roboto_300Light,
  Roboto_400Regular,
  Roboto_500Medium,
  Roboto_700Bold,
  Roboto_900Black,
} from '@expo-google-fonts/roboto';
export {
    ErrorBoundary,
} from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import Constants from "expo-constants";
import * as trace_events from "node:trace_events";

SplashScreen.preventAutoHideAsync();


// 启动屏幕组件
// function SplashScreen() {
//     return (
//         <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
//             {/*<ActivityIndicator size="large"/>*/}
//             <View style={CommonStyles.size12}>
//                 <SvgXml xml='<svg width="49" height="48" viewBox="0 0 49 48" fill="none" >
//                         <rect x="0.5" width="48" height="48" rx="12" fill="#121A26"/>
//                         <path fill-rule="evenodd" clip-rule="evenodd" d="M13.8265 12.3219C16.3534 10.3136 19.4594 9.28074 22.6237 9.39646L22.6226 9.3977C28.5866 9.62564 33.7445 13.8414 35.4322 19.8673C37.1199 25.8933 34.9594 32.3804 30.0668 35.9778C25.1741 39.5752 18.6447 39.4775 13.8511 35.7352C13.3468 35.3451 13.0349 34.7377 13.0011 34.0798C12.9673 33.422 13.2152 32.7827 13.6766 32.3376C14.4135 31.618 15.5354 31.5608 16.335 32.202C20.3928 35.4856 26.1632 34.9521 29.6152 30.9742C30.0029 30.5236 30.1683 29.908 30.0621 29.3104C29.9559 28.7127 29.5904 28.2017 29.0741 27.9291C28.3381 27.539 27.445 27.7175 26.8959 28.3643C25.1894 30.3342 22.5084 30.9976 20.147 30.0343C17.7856 29.071 16.2292 26.6791 16.2292 24.0132C16.2292 21.3472 17.7856 18.9553 20.147 17.992C22.5084 17.0287 25.1894 17.6921 26.8959 19.662L26.9861 19.7581C27.3467 20.1125 27.8264 20.3015 28.3195 20.2835C28.8126 20.2654 29.2787 20.0419 29.6152 19.662C30.278 18.8829 30.2569 17.6981 29.566 16.9461C26.1001 13.0193 20.358 12.5322 16.3397 15.8243C15.548 16.4715 14.4261 16.4148 13.6977 15.6899C13.2331 15.2566 12.9781 14.6266 13.0031 13.9737C13.028 13.3209 13.3304 12.7144 13.8265 12.3219ZM19.3966 25.8069C20.0061 26.928 21.1376 27.6217 22.3647 27.6265H22.3659C24.2629 27.6337 25.8062 26.0206 25.813 24.0237C25.8198 22.0267 24.2875 20.4021 22.3905 20.3949C21.1634 20.3901 20.027 21.0748 19.4094 22.1911C18.7919 23.3074 18.787 24.6857 19.3966 25.8069Z" fill="white"/>
//                     </svg>' width="100%" height="100%"/>
//             </View>
//         </View>
//     );
// }

// 保护路由的组件
/*function AuthGuard({children}: { children: React.ReactNode }) {
    const {state} = useAppContext();
    const segments = useSegments();
    const router = useRouter();

    // useEffect(() => {
    //     // 如果状态还未恢复，等待
    //     if (!state.isHydrated) return;
    //
    //     const inAuthGroup = segments[0] === 'auth'
    //
    //     if (!state.isLoggedIn && !inAuthGroup) {
    //         // 未登录，重定向到登录页
    //         router.replace('/auth/login');
    //     } else if (state.isLoggedIn && inAuthGroup) {
    //         // 已登录，重定向到首页
    //         router.replace('/tabs/tab1');
    //     }
    // }, [state.isLoggedIn, segments, state.isHydrated]);

    // 显示启动屏幕直到状态恢复
    if (!state.isHydrated) {
        return <SplashScreen/>;
    }

    return <>{children}</>;
}*/

export default function RootLayout() {
    const [loaded, error] = useFonts({
        SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
        ...FontAwesome.font,
        // Roboto 字体变体
        'Roboto-Thin': Roboto_100Thin,
        'Roboto-Light': Roboto_300Light,
        'Roboto-Regular': Roboto_400Regular,
        'Roboto-Medium': Roboto_500Medium,
        'Roboto-Bold': Roboto_700Bold,
        'Roboto-Black': Roboto_900Black,
    });

    const [styleLoaded, setStyleLoaded] = useState(false);
    // Expo Router uses Error Boundaries to catch errors in the navigation tree.
    useEffect(() => {
        if (error) throw error;
    }, [error]);

    useEffect(() => {
        if (loaded) {
            SplashScreen.hideAsync();
        }
    }, [loaded]);
    return <RootLayoutNav/>;
}

function RootLayoutNav() {
    const pathname = usePathname();
    const [colorMode, setColorMode] = useState<'light' | 'dark'>('light');

    return (
        <>
            <AppProvider>
                {/*<AuthGuard>*/}
                <GluestackUIProvider mode={colorMode}>
                    <ThemeProvider value={colorMode === 'dark' ? DarkTheme : DefaultTheme}>
                        <StatusBar
                            style='dark'
                            backgroundColor='transparent'
                            translucent={true}
                        />
                        <Stack
                            screenOptions={{
                                animation: 'slide_from_right',
                                animationTypeForReplace: 'push', // 'push' 或 'pop'
                                gestureEnabled: true, // 是否启用手势
                                gestureDirection: 'horizontal', // 手势方向: 'horizontal' | 'vertical'
                                headerShown: false
                            }}
                        >
                        </Stack>
                        {/*{pathname === '/' && (*/}
                        {/*  <Fab*/}
                        {/*    onPress={() =>*/}
                        {/*      setColorMode(colorMode === 'dark' ? 'light' : 'dark')*/}
                        {/*    }*/}
                        {/*    className="m-6"*/}
                        {/*    size="lg"*/}
                        {/*  >*/}
                        {/*    <FabIcon as={colorMode === 'dark' ? MoonIcon : SunIcon} />*/}
                        {/*  </Fab>*/}
                        {/*)}*/}
                    </ThemeProvider>
                </GluestackUIProvider>
                {/*</AuthGuard>*/}
            </AppProvider>
        </>
    );
}
