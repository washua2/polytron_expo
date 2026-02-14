
import {Button, Platform, SafeAreaView, Text, View,TouchableOpacity} from 'react-native';
import React from "react";
import { useLocalSearchParams } from 'expo-router';
import {scaleFont} from "@/styles/common";
import BgArrowLeftIcon from "@/assets/svg/common/BgArrowLeftIcon.svg";
import {back} from "@/utils";

export type WebviewVideoRef = {
    setMuted: (muted: boolean) => void;
    rotate: (payload: { yawDeg?: number; pitchDeg?: number }) => void;
    setQuality: (payload: { endpoint: string }) => void;
    send: (type: string, payload?: any) => void;
};

// 在组件中使用
type WebviewVideoProps = {
    height?: number|string;
    sourceUri?: string;
    onEvent?: (event: { type: string; payload?: any }) => void;
    backgroundColor?: string;
};
const WebBrowserExample = React.forwardRef<WebviewVideoRef, WebviewVideoProps>(function WebBrowserExample({height=scaleFont(210), sourceUri='http://192.168.0.133:5500/videoView.html', onEvent, backgroundColor='transparent'}, ref) {
    const params = useLocalSearchParams<{ streamUrl?: string }>();
    const streamUrl = React.useMemo(() => {
        const raw = (params?.streamUrl ?? '').toString();
        try { return decodeURIComponent(raw); } catch { return raw; }
    }, [params?.streamUrl]);
    let WebViewComp: any = null;
    const innerRef = React.useRef<any>(null);
    if (Platform.OS === 'ios' || Platform.OS === 'android') {
        WebViewComp = require('react-native-webview').WebView;
    }
    const inject = React.useCallback((js: string) => {
        try {
            innerRef.current?.injectJavaScript?.(js + '\ntrue;');
        } catch (e) {
            console.warn('inject error', e);
        }
    }, []);

    React.useImperativeHandle(ref, () => ({
        setMuted(muted: boolean){
            inject(`(function(){ try{ window.__APP__ && window.__APP__.setMuted(${muted}); }catch(e){} })();`);
        },
        rotate(payload: { yawDeg?: number; pitchDeg?: number }){
            const yaw = Number(payload?.yawDeg||0);
            const pitch = Number(payload?.pitchDeg||0);
            inject(`(function(){ try{ window.__APP__ && window.__APP__.rotate({ yawDeg: ${yaw}, pitchDeg: ${pitch} }); }catch(e){} })();`);
        },
        setQuality(payload: { endpoint: string }){
            const ep = (payload?.endpoint||'').replace(/`/g,'');
            inject(`(function(){ try{ window.__APP__ && window.__APP__.setQuality({ endpoint: "${ep}" }); }catch(e){} })();`);
        },
        send(type: string, payload?: any){
            const body = JSON.stringify({ type, payload });
            inject(`(function(){ try{ if(window.__APP__ && window.__APP__[${JSON.stringify('onNativeMessage')}]){ window.__APP__.onNativeMessage(${body}); } }catch(e){} })();`);
        }
    }), [inject]);

    return (
            <View className='w-full ' style={{
                width: '100%',
                height: '100%',
                position: 'absolute',
                top: 0,
                backgroundColor,
            }}>
                <TouchableOpacity onPress={() => {back()}} style={{
                    top: scaleFont(54),
                    left: scaleFont(24),
                    zIndex: 9
                }}>
                    <BgArrowLeftIcon/>
                </TouchableOpacity>
                {
                    WebViewComp ? (
                        // 使用 WebView 来加载 WebRTC 页面
                        <WebViewComp
                            ref={innerRef}
                            source={require('@/test/videoView.html')}
                            originWhitelist={['*']}
                            javaScriptEnabled={true}
                            domStorageEnabled={true}
                            allowsInlineMediaPlayback={true}
                            mediaPlaybackRequiresUserAction={false}
                            allowsFullscreenVideo={true}
                            renderToHardwareTextureAndroid={true}
                            setSupportMultipleWindows={false}
                            mixedContentMode="always"
                            thirdPartyCookiesEnabled={true}
                            sharedCookiesEnabled={true}
                            startInLoadingState={true}
                            scalesPageToFit={false}
                            bounces={false}
                            scrollEnabled={false}
                            showsHorizontalScrollIndicator={false}
                            showsVerticalScrollIndicator={false}
                            onError={(syntheticEvent: any) => {
                                const { nativeEvent } = syntheticEvent;
                                console.error('WebView error: ', nativeEvent);
                            }}
                            onHttpError={(syntheticEvent: any) => {
                                const { nativeEvent } = syntheticEvent;
                                console.error('HTTP error: ', nativeEvent.statusCode);
                            }}
                            onLoadProgress={({ nativeEvent }: any) => {
                                // console.log('Loading progress: ', nativeEvent.progress);
                            }}
                            onLoadEnd={() => {
                                // 注入一次 web_ready 通知
                                inject(`(function(){ try{ if(window.ReactNativeWebView){ window.ReactNativeWebView.postMessage(JSON.stringify({type:'web_ready'})); } }catch(e){} })();`);
                                // 如果路由带有 streamUrl，则设置为播放端点
                                if (streamUrl) {
                                    const ep = String(streamUrl).replace(/`/g,'');
                                    inject(`(function(){ try{ window.__APP__ && window.__APP__.setQuality({ endpoint: "${ep}" }); }catch(e){} })();`);
                                }
                            }}
                            onMessage={(event: any) => {
                                try {
                                    const data = JSON.parse(event?.nativeEvent?.data || '{}');
                                    console.log('收到消息',data);

                                    if (onEvent && data && typeof data.type === 'string') {
                                        onEvent({ type: data.type, payload: data.payload });
                                    }
                                } catch {
                                    // 忽略非 JSON 消息
                                }
                            }}
                            userAgent="Mozilla/5.0 (Linux; Android 10; Mobile) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.120 Mobile Safari/537.36"
                            style={{
                                width: '100%',
                                height: scaleFont(208),
                                overflow: 'hidden',
                                backgroundColor,
                            }}
                        />
                    ) : (
                        <View style={[{ alignItems: 'center', justifyContent: 'center' ,           width: '100%',
                            height: scaleFont(208),
                            overflow: 'hidden', backgroundColor}]}>
                            <Text style={{ color: '#fff' }}>Unsupported platform</Text>
                        </View>
                    )
                }
            </View>
    );
});

export default WebBrowserExample;
