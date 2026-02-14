

import {Button, Platform, SafeAreaView, Text, View} from 'react-native';
import Constants from "expo-constants";
import { WebView } from 'react-native-webview';
import React from "react";
import {scaleFont} from "@/styles/common";

export type WebviewVideoRef = {
    setMuted: (muted: boolean) => void;
    rotate: (payload: { yawDeg?: number; pitchDeg?: number }) => void;
    setQuality: (payload: { endpoint: string }) => void;
    setMp4: (payload: { url: string }) => void;
    send: (type: string, payload?: any) => void;
    captureWebView: () => void;
     // 新增播放控制方法
    play: () => void;
    pause: () => void;
    togglePlay: () => void;
};

// 在组件中使用
type WebviewVideoProps = {
    height?: number|string;
    sourceUri?: string;
    onEvent?: (event: { type: string; payload?: any }) => void;
    backgroundColor?: string;
};
const WebBrowserExample = React.forwardRef<WebviewVideoRef, WebviewVideoProps>(function WebBrowserExample({height=scaleFont(210), sourceUri, onEvent, backgroundColor='#000'}, ref) {
    let WebViewComp: any = null;
    const innerRef = React.useRef<any>(null);
    const [webReady, setWebReady] = React.useState(false);
    if (Platform.OS === 'ios' || Platform.OS === 'android') {
        WebViewComp = require('react-native-webview').WebView;
    }

    const inject = React.useCallback((js: string) => {
        try {
            innerRef.current?.injectJavaScript?.(js + '\ntrue;');
        } catch (e) {
            console.log('inject error', e);
        }
    }, []);

    // 当 sourceUri 或 web 准备就绪时，注入播放地址
    React.useEffect(() => {
        // const ep = (sourceUri || '').trim();
        const ep = sourceUri;
        if (webReady && ep) {
          const isMp4 = /\.mp4/i.test(ep);
          if (isMp4) {
              inject(`(function(){ try{ window.__APP__ && window.__APP__.setMp4({ url: ${JSON.stringify(ep)} }); }catch(e){} })();`);
          } else {
              inject(`(function(){ try{ window.__APP__ && window.__APP__.setQuality({ endpoint: ${JSON.stringify(ep)} }); }catch(e){} })();`);
          }
        }
    }, [sourceUri, webReady, inject]);
    const captureWebView = () => {
        const captureScript = `
      function takeScreenshot() {
        try {
          // 方法1: 使用专门的截图函数（优先）
          if (typeof window.captureScreenshot === 'function') {
            const imageData = window.captureScreenshot();
            if (imageData) {
              window.ReactNativeWebView.postMessage(JSON.stringify({
                type: 'WEBVIEW_CAPTURE_SUCCESS',
                data: imageData
              }));
              return;
            }
          }
          
          // 方法2: 直接从Three.js renderer获取Canvas内容
          if (window.renderer && window.renderer.domElement) {
            const canvas = window.renderer.domElement;
            if (canvas && canvas.toDataURL) {
              // 确保渲染完成
              if (window.renderer.render && window.scene && window.camera) {
                window.renderer.render(window.scene, window.camera);
              }
              const imageData = canvas.toDataURL('image/png', 0.9);
              window.ReactNativeWebView.postMessage(JSON.stringify({
                type: 'WEBVIEW_CAPTURE_SUCCESS',
                data: imageData
              }));
              return;
            }
          }
          
          // 方法3: 尝试html2canvas作为备选
          if (typeof html2canvas !== 'undefined') {
            html2canvas(document.body, {
              scale: 2,
              useCORS: true,
              allowTaint: true,
              backgroundColor: '#000000',
              logging: false,
              width: window.innerWidth,
              height: window.innerHeight,
              canvas: null,
              foreignObjectRendering: true
            }).then(canvas => {
              const imageData = canvas.toDataURL('image/png', 0.9);
              window.ReactNativeWebView.postMessage(JSON.stringify({
                type: 'WEBVIEW_CAPTURE_SUCCESS',
                data: imageData
              }));
            }).catch(error => {
              tryDirectVideoCapture();
            });
          } else {
            // 动态加载 html2canvas
            const script = document.createElement('script');
            script.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
            script.onload = () => {
              html2canvas(document.body, {
                scale: 2,
                useCORS: true,
                allowTaint: true,
                backgroundColor: '#000000',
                logging: false,
                width: window.innerWidth,
                height: window.innerHeight,
                canvas: null,
                foreignObjectRendering: true
              }).then(canvas => {
                const imageData = canvas.toDataURL('image/png', 0.9);
                window.ReactNativeWebView.postMessage(JSON.stringify({
                  type: 'WEBVIEW_CAPTURE_SUCCESS',
                  data: imageData
                }));
              }).catch(error => {
                tryDirectVideoCapture();
              });
            };
            script.onerror = () => {
              tryDirectVideoCapture();
            };
            document.head.appendChild(script);
          }
        } catch (error) {
          console.log('Screenshot error:', error);
          tryDirectVideoCapture();
        }
      }
      
      function tryDirectVideoCapture() {
        try {
          // 方法4: 尝试直接捕获video元素
          const video = document.querySelector('video');
          if (video && video.videoWidth > 0 && video.videoHeight > 0) {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
            const imageData = canvas.toDataURL('image/png', 0.9);
            window.ReactNativeWebView.postMessage(JSON.stringify({
              type: 'WEBVIEW_CAPTURE_SUCCESS',
              data: imageData
            }));
            return;
          }
        } catch (e) {
          console.log('Direct video capture failed:', e);
        }
        
        // 如果所有方法都失败，返回错误
        window.ReactNativeWebView.postMessage(JSON.stringify({
          type: 'WEBVIEW_CAPTURE_ERROR',
          error: 'All capture methods failed'
        }));
      }
      
      takeScreenshot();
      true;
    `;
        innerRef.current.injectJavaScript(captureScript);
    };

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
        setMp4(payload: { url: string }){
            const url = (payload?.url||'').replace(/`/g,'');
            inject(`(function(){ try{ window.__APP__ && window.__APP__.setMp4({ url: "${url}" }); }catch(e){} })();`);
        },
        send(type: string, payload?: any){
            const body = JSON.stringify({ type, payload });
            inject(`(function(){ try{ if(window.__APP__ && window.__APP__[${JSON.stringify('onNativeMessage')}]){ window.__APP__.onNativeMessage(${body}); } }catch(e){} })();`);
        },
        // 新增播放控制方法
    play() {
        // 方法1: 通过 send 方法发送播放指令
        this.send('play');
        // 方法2: 直接调用网页中的播放函数
        inject(`(function(){ 
            try { 
                // 尝试调用网页中的播放函数
                if (window.__APP__ && window.__APP__.play) {
                    window.__APP__.play();
                } else {
                    // 如果没有专门的播放函数，尝试直接操作 video 元素
                    const video = document.querySelector('video');
                    if (video && video.pause) {
                        video.play().catch(e => console.log('Play failed:', e));
                    }
                }
            } catch(e) {
                console.log('Play error:', e);
            }
        })();`);
    },
    
    pause() {
        // 方法1: 通过 send 方法发送暂停指令
        this.send('pause');
        // 方法2: 直接调用网页中的暂停函数
        inject(`(function(){ 
            try { 
                if (window.__APP__ && window.__APP__.pause) {
                    window.__APP__.pause();
                } else {
                    const video = document.querySelector('video');
                    if (video && video.pause) {
                        video.pause();
                    }
                }
            } catch(e) {
                console.log('Pause error:', e);
            }
        })();`);
    },
    
    togglePlay() {
        inject(`(function(){ 
            try { 
                if (window.__APP__ && window.__APP__.togglePlay) {
                    window.__APP__.togglePlay();
                } else {
                    const video = document.querySelector('video');
                    if (video) {
                        if (video.paused) {
                            video.play().catch(e => console.log('Play failed:', e));
                        } else {
                            video.pause();
                        }
                    }
                }
            } catch(e) {
                console.log('Toggle play error:', e);
            }
        })();`);
    },
        captureWebView
    }), [inject]);

    return (
        <View className='w-full h-full' style={{
            width: '100%',
            height: height as any,
            backgroundColor,
        }}>
            {
                WebViewComp ? (
                    // 使用 WebView 来加载 WebRTC 页面
                    <WebViewComp
                        ref={innerRef}
                        source={require('@/test/videoView.html')}
                        contentInset={{ top: 0, bottom: 0 }}
                        originWhitelist={['*']}
                        javaScriptEnabled={true}
                        domStorageEnabled={true}
                        allowsInlineMediaPlayback={true}
                        mediaPlaybackRequiresUserAction={false}
                        allowsFullscreenVideo={true}
                        renderToHardwareTextureAndroid={true}
                        setSupportMultipleWindows={false}
                        mixedContentMode="always"
                        allowFileAccess={true}
                        allowFileAccessFromFileURLs={true}
                        allowUniversalAccessFromFileURLs={true}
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
                            console.log('WebView error: ', nativeEvent);
                        }}
                        onHttpError={(syntheticEvent: any) => {
                            const { nativeEvent } = syntheticEvent;
                            console.log('HTTP error: ', nativeEvent.statusCode);
                        }}
                        onLoadProgress={({ nativeEvent }: any) => {
                            // console.log('Loading progress: ', nativeEvent.progress);
                        }}
                        onLoadEnd={() => {
                            // 注入一次 web_ready 通知
                            inject(`(function(){ try{ if(window.ReactNativeWebView){ window.ReactNativeWebView.postMessage(JSON.stringify({type:'web_ready'})); } }catch(e){} })();`);
                            setWebReady(true);
                            // const ep = (sourceUri || '').trim();
                            const ep = sourceUri;
                            if (ep) {
                                const isMp4 = /\.mp4/i.test(ep);
                                if (isMp4) {
                                    inject(`(function(){ try{ window.__APP__ && window.__APP__.setMp4({ url: ${JSON.stringify(ep)} }); }catch(e){} })();`);
                                } else {
                                    inject(`(function(){ try{ window.__APP__ && window.__APP__.setQuality({ endpoint: ${JSON.stringify(ep)} }); }catch(e){} })();`);
                                }
                            }
                        }}
                        onMessage={(event: any) => {
                            try {
                                const data = JSON.parse(event?.nativeEvent?.data || '{}');
                                // console.log('收到消息', data);

                                if (data.type === 'WEBVIEW_CAPTURE_SUCCESS') {
                                    const base64Image = data.data;
                                    console.log('WebView截图成功');
                                    if (onEvent) {
                                        onEvent({ type: 'WEBVIEW_CAPTURE_SUCCESS', payload: { image: base64Image } });
                                    }
                                } else if (data.type === 'WEBVIEW_CAPTURE_ERROR') {
                                    console.log('WebView截图失败:', data.error);
                                    if (onEvent) {
                                        onEvent({ type: 'WEBVIEW_CAPTURE_ERROR', payload: { error: data.error } });
                                    }
                                } else if (onEvent && data && typeof data.type === 'string') {
                                    onEvent({ type: data.type, payload: data.payload });
                                    if (data.type === 'web_ready') {
                                        setWebReady(true);
                                        // const ep = (sourceUri || '').trim();
                                        const ep = sourceUri;
                                        if (ep) {
                                            const isMp4 = /\.mp4/i.test(ep);
                                            if (isMp4) {
                                                inject(`(function(){ try{ window.__APP__ && window.__APP__.setMp4({ url: ${JSON.stringify(ep)} }); }catch(e){} })();`);
                                            } else {
                                                inject(`(function(){ try{ window.__APP__ && window.__APP__.setQuality({ endpoint: ${JSON.stringify(ep)} }); }catch(e){} })();`);
                                            }
                                        }
                                    }
                                }
                            } catch {
                                // 忽略非 JSON 消息
                            }
                        }}
                        userAgent="Mozilla/5.0 (Linux; Android 10; Mobile) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.120 Mobile Safari/537.36"
                        style={{
                            width: '100%',
                            // height: scaleFont(208),
                            height: '100%',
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
