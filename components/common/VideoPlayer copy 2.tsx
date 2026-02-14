import { TouchableOpacity, View, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { Image } from "@/components/ui/image";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Text } from "@/components/ui/text";
import { router, useLocalSearchParams } from "expo-router";
import { scaleFont } from "@/styles/common";
import { WebView } from 'react-native-webview';
import * as MediaLibrary from 'expo-media-library';
import * as FileSystem from 'expo-file-system';
import { PanGestureHandler, PanGestureHandlerGestureEvent } from 'react-native-gesture-handler';

import FullScreenIcon from "@/assets/images/videoBox/FullScreenIcon.svg";
import VoiceaIcon from "@/assets/images/videoBox/VoiceaIcon.svg";
import VoiceaIcona from "@/assets/images/videoBox/VoiceaIcona.svg";
import CameraIcon from "@/assets/images/videoBox/CameraIcon.svg";
import MoM2x from "@/assets/images/videoBox/MoM2x.svg";
import L10Icon from "@/assets/images/status/l10Icon";
import PlayIcon from "@/assets/images/status/playIcon";
import PauseIcon from "@/assets/images/status/PauseIcon";
import R10Icon from "@/assets/images/status/r10Icon";
import ViewShot from 'react-native-view-shot';

export type VideoBoxRef = {
  rotateYaw: (deg: number) => void;
  rotatePitch: (deg: number) => void;
};

type VideoBoxProps = {
  showHandleBtn?: boolean,
  showNowStr?: boolean,
  streamUrl?: string,
  currentTimeSeconds?: number,
  onProgress?: (seconds: number) => void,
  qualitySources?: { name: string; uri: string }[],
  onQualityChange?: (payload: { index: number; name: string; uri: string }) => void,
  onMuteChange?: (muted: boolean) => void,
  height?: any,
  enableTimelineSync?: boolean,
  onTimelineSync?: (seconds: number) => void,
  timelineSyncThreshold?: number,
  onDurationChange?: (durationSeconds: number) => void,
};

/** ---------- 内联 WebView + three.js ---------- */
type Web360Ref = {
  play: () => void;
  pause: () => void;
  seekTo: (ms: number) => void;
  seekBy: (seconds: number) => void;
  setMuted: (muted: boolean) => void;
  setSource: (uri: string) => void;
  rotate: (yawDeg: number, pitchDeg: number) => void;
  snapshot: () => void;
};
type Web360Props = {
  uri?: string;
  muted?: boolean;
  autoPlay?: boolean;
  backgroundColor?: string;
  height?: number | string;
  onReady?: () => void;
  onProgress?: (seconds: number) => void;
  onDuration?: (seconds: number) => void;
  onPlayingChange?: (p: boolean) => void;
  onSnapshot?: (dataUrl: string) => void;
};

function buildHtml(src: string, muted: boolean, autoPlay: boolean, bg: string) {
  return [
    '<!doctype html><html><head><meta charset="utf-8"/>',
    '<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no"/>',
    '<style>html,body,#app{margin:0;padding:0;width:100%;height:100%;background:', bg, ';overflow:hidden}',
    'canvas{display:block;touch-action:none;-ms-touch-action:none;-webkit-user-select:none;user-select:none}',
    '#app{overscroll-behavior:contain}</style>',
    '</head><body><div id="app"></div><script>',
    'var RN=window.ReactNativeWebView;',
    'function loadScript(s){return new Promise(function(res,rej){var el=document.createElement("script");el.src=s;el.onload=function(){res()};el.onerror=function(){rej()};document.head.appendChild(el);});}',
    '(function(){',
    'loadScript("https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js")',
    '.then(function(){return loadScript("https://cdn.jsdelivr.net/npm/three@0.160.0/examples/js/controls/OrbitControls.js")})',
    '.then(function(){',
      'var container=document.getElementById("app");',
      'var video=document.createElement("video");',
      'video.setAttribute("playsinline","");video.setAttribute("webkit-playsinline","");',
      'video.setAttribute("crossorigin","anonymous");video.loop=true;video.preload="auto";',
      'video.muted=', String(!!muted), ';',
      'video.src=', JSON.stringify(src || ''), ';',
      'var renderer=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});',
      'renderer.setSize(container.clientWidth,container.clientHeight);',
      'renderer.domElement.style.touchAction="none";',
      'container.appendChild(renderer.domElement);',
      'var scene=new THREE.Scene();',
      'var camera=new THREE.PerspectiveCamera(75,container.clientWidth/container.clientHeight,0.1,1100);',
      'camera.position.set(0,0,0.1);',
      'var controls=new THREE.OrbitControls(camera,renderer.domElement);',
      'controls.enableZoom=false;controls.enablePan=false;controls.enableDamping=true;controls.dampingFactor=0.06;controls.rotateSpeed=0.25;',
      'var geometry=new THREE.SphereGeometry(500,64,48);geometry.scale(-1,1,1);',
      'var tex=new THREE.VideoTexture(video);tex.minFilter=THREE.LinearFilter;tex.magFilter=THREE.LinearFilter;tex.format=THREE.RGBFormat;',
      'var material=new THREE.MeshBasicMaterial({map:tex,side:THREE.BackSide});',
      'var mesh=new THREE.Mesh(geometry,material);scene.add(mesh);',
      'function onResize(){camera.aspect=container.clientWidth/container.clientHeight;camera.updateProjectionMatrix();renderer.setSize(container.clientWidth,container.clientHeight);}window.addEventListener("resize",onResize);',
      // 自动播放（静音可行）
      (autoPlay ? 'video.play().catch(function(){}) ;' : ''),
      // 心跳
      'var last=-1;setInterval(function(){var d=isFinite(video.duration)?Math.max(0,video.duration):0;var p=isFinite(video.currentTime)?Math.max(0,video.currentTime):0;',
      'if(Math.abs(p-last)>=0.5){last=p;RN&&RN.postMessage(JSON.stringify({type:"progress",position:p,duration:d,playing:!video.paused&&!video.ended}));}},1000);',
      'video.addEventListener("loadedmetadata",function(){var d=isFinite(video.duration)?Math.max(0,video.duration):0;RN&&RN.postMessage(JSON.stringify({type:"duration",duration:d}));});',
      'video.addEventListener("play",function(){RN&&RN.postMessage(JSON.stringify({type:"playing",value:true}));});',
      'video.addEventListener("pause",function(){RN&&RN.postMessage(JSON.stringify({type:"playing",value:false}));});',
      '(function loop(){controls.update();renderer.render(scene,camera);requestAnimationFrame(loop);})();',
      // 收指令
      'function handleMsg(e){var data=null;try{data=JSON.parse(e.data)}catch(e){};if(!data)return;',
      'switch(data.type){',
        'case "setSource": if(typeof data.uri==="string"){video.src=data.uri;video.load();video.play().catch(function(){});RN&&RN.postMessage(JSON.stringify({type:"sourceChanged"}));}break;',
        'case "play": video.play().catch(function(){}); break;',
        'case "pause": video.pause(); break;',
        'case "seek": try{video.currentTime=Math.max(0,(data.seconds||0));}catch(e){}; break;',
        'case "seekBy": try{video.currentTime=Math.max(0,(video.currentTime||0)+(data.deltaSeconds||0));}catch(e){}; break;',
        'case "setMuted": video.muted=!!data.muted; break;',
        'case "rotate": var yaw=(data.yawDeg||0)*Math.PI/180; var pitch=(data.pitchDeg||0)*Math.PI/180; controls.rotateLeft(-yaw); controls.rotateUp(pitch); break;',
        'case "snapshot": try{var u=renderer.domElement.toDataURL("image/png"); RN&&RN.postMessage(JSON.stringify({type:"snapshot",dataUrl:u}));}catch(err){RN&&RN.postMessage(JSON.stringify({type:"snapshot",error:String(err)}));} break;',
      '}',
      '}',
      'document.addEventListener("message",handleMsg);window.addEventListener("message",handleMsg);',
      'RN&&RN.postMessage(JSON.stringify({type:"ready"}));',
    '}).catch(function(e){RN&&RN.postMessage(JSON.stringify({type:"error",message:String(e)}));});',
    '})();</script></body></html>'
  ].join('');
}

const Web360 = React.forwardRef<Web360Ref, Web360Props>(function Web360({
  uri, muted = true, autoPlay = true, backgroundColor = '#000', height = '100%',
  onReady, onProgress, onDuration, onPlayingChange, onSnapshot,
}, ref) {
  const webRef = useRef<WebView>(null);
  const html = useMemo(() => buildHtml(uri || '', muted, autoPlay, backgroundColor), [uri, muted, autoPlay, backgroundColor]);

  const send = (payload: any) => {
    const s = JSON.stringify(payload).replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\u2028|\u2029/g, '');
    webRef.current?.injectJavaScript(`(function(){document.dispatchEvent(new MessageEvent('message',{data:\`${s}\`}));})();true;`);
  };

  React.useImperativeHandle(ref, () => ({
    play: () => send({ type: 'play' }),
    pause: () => send({ type: 'pause' }),
    seekTo: (ms: number) => send({ type: 'seek', seconds: Math.max(0, Math.floor(ms / 1000)) }),
    seekBy: (seconds: number) => send({ type: 'seekBy', deltaSeconds: seconds }),
    setMuted: (m: boolean) => send({ type: 'setMuted', muted: !!m }),
    setSource: (u: string) => send({ type: 'setSource', uri: u, autoPlay: true }),
    rotate: (yaw: number, pitch: number) => send({ type: 'rotate', yawDeg: yaw, pitchDeg: pitch }),
    snapshot: () => send({ type: 'snapshot' }),
  }), []);

  const onMessage = (e: any) => {
    let data: any = null; try { data = JSON.parse(e.nativeEvent.data); } catch { return; }
    switch (data.type) {
      case 'ready': onReady?.(); break;
      case 'progress':
        if (typeof data.position === 'number') onProgress?.(Math.floor(data.position));
        if (typeof data.duration === 'number') onDuration?.(Math.floor(data.duration));
        if (typeof data.playing === 'boolean') onPlayingChange?.(!!data.playing);
        break;
      case 'duration': if (typeof data.duration === 'number') onDuration?.(Math.floor(data.duration)); break;
      case 'playing': onPlayingChange?.(!!data.value); break;
      case 'snapshot': if (data.dataUrl) onSnapshot?.(data.dataUrl); break;
      default: break;
    }
  };

  return (
    <View style={{ width: '100%', height }}>
      <WebView
        ref={webRef}
        originWhitelist={['*']}
        allowsInlineMediaPlayback
        mediaPlaybackRequiresUserAction={false}
        javaScriptEnabled
        domStorageEnabled
        scrollEnabled={false}
        bounces={false}
        onMessage={onMessage}
        source={{ html }}
        androidHardwareAccelerationDisabled={false}
        allowsBackForwardNavigationGestures={false}
        scalesPageToFit={false}
        style={{ backgroundColor }}
      />
    </View>
  );
});

/** ---------- 你的主组件（手势由 RN 层负责） ---------- */
function VideoBoxInner({
  showHandleBtn = true,
  showNowStr = true,
  streamUrl,
  currentTimeSeconds,
  onProgress,
  qualitySources,
  onQualityChange,
  onMuteChange,
  enableTimelineSync = false,
  onTimelineSync,
  timelineSyncThreshold = 1,
  onDurationChange,
}: VideoBoxProps, ref: React.Ref<VideoBoxRef>) {
  const viewRef = useRef<ViewShot | null>(null);
  const webRef = useRef<Web360Ref | null>(null);
  useLocalSearchParams();

  const [voice, setVoice] = useState(false); // false=静音（利于自动播）
  const [isLoading, setIsLoading] = useState(true);
  const [currentSourceUrl, setCurrentSourceUrl] = useState(streamUrl || 'https://vizzio.ai/v1/videos/polytron_video/sg_office1.mp4');
  const [isPlaying, setIsPlaying] = useState(false);
  const [controlsVisible, setControlsVisible] = useState(true);
  const hideTimerRef = useRef<any>(null);
  const [nowStr, setNowStr] = useState('');
  const [snapshotUri, setSnapshotUri] = useState<string | null>('');

  const lastEmitRef = useRef<number>(0);
  const syncTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearHideTimer = useCallback(() => {
    if (hideTimerRef.current) { clearTimeout(hideTimerRef.current); hideTimerRef.current = null; }
  }, []);

  const transientShowControls = useCallback((ms: number = 3000) => {
    setControlsVisible(true);
    clearHideTimer();
    hideTimerRef.current = setTimeout(() => { setControlsVisible(false); hideTimerRef.current = null; }, ms);
  }, [clearHideTimer]);

  const sizes = useMemo(() => ({
    bottomBarBottom: scaleFont(10),
    bottomBarHeight: scaleFont(40),
    bottomBarPadding: scaleFont(28),
    iconWH: scaleFont(20),
    videoTextSize: scaleFont(12),
  }), []);

  const handleSeek = useCallback(async (deltaMs: number) => {
    try { webRef.current?.seekBy(deltaMs / 1000); transientShowControls(); } catch {}
  }, [transientShowControls]);

  const handleTogglePlay = useCallback(async () => {
    try { if (isPlaying) webRef.current?.pause(); else webRef.current?.play(); transientShowControls(); } catch {}
  }, [isPlaying, transientShowControls]);

  const handleToggleVoice = useCallback(() => {
    const next = !voice;
    setVoice(next);
    webRef.current?.setMuted(!next);     // voice=true => 取消静音
    onMuteChange?.(!next);               // 回调给外层（传的是 muted）
  }, [voice, onMuteChange]);

  const takeSnapshot = useCallback(async () => {
    try {
      const { status } = await MediaLibrary.requestPermissionsAsync(true);
      if (status !== 'granted') { Alert.alert('You need media library permission to save the file.'); return; }
      // 让 Web 端截图
      webRef.current?.snapshot();
    } catch (e) { console.log('保存图片失败：', e); }
  }, []);

  // 外部时间轴同步
  useEffect(() => {
    if (currentTimeSeconds == null) return;
    if (syncTimeoutRef.current) { clearTimeout(syncTimeoutRef.current); syncTimeoutRef.current = null; }
    syncTimeoutRef.current = setTimeout(() => { webRef.current?.seekTo(Math.floor(currentTimeSeconds * 1000)); }, 50);
    return () => { if (syncTimeoutRef.current) { clearTimeout(syncTimeoutRef.current); syncTimeoutRef.current = null; } };
  }, [currentTimeSeconds]);

  // 源更新
  useEffect(() => {
    if (!streamUrl) return;
    setIsLoading(true);
    setCurrentSourceUrl(streamUrl);
    webRef.current?.setSource(streamUrl);
  }, [streamUrl]);

  // 顶部时间
  useEffect(() => {
    const updateNow = () => {
      const d = new Date();
      const yyyy = d.getFullYear();
      const mm = String(d.getMonth() + 1).padStart(2, '0');
      const dd = String(d.getDate()).padStart(2, '0');
      const hh = String(d.getHours()).padStart(2, '0');
      const mi = String(d.getMinutes()).padStart(2, '0');
      const ss = String(d.getSeconds()).padStart(2, '0');
      setNowStr(`${yyyy}/${mm}/${dd} ${hh}:${mi}:${ss}`);
    };
    updateNow();
    const timer = setInterval(updateNow, 1000);
    return () => clearInterval(timer);
  }, []);

  React.useImperativeHandle(ref, () => ({
    rotateYaw: (deg: number) => webRef.current?.rotate(deg, 0),
    rotatePitch: (deg: number) => webRef.current?.rotate(0, deg),
  }), []);

  /** ---- 关键：用 RN 捕获拖动并驱动 Web 的 rotate ---- */
  const lastTX = useRef(0);
  const lastTY = useRef(0);
  const ROTATE_SCALE = 0.15; // 每移动 1px -> 0.15°
  const onPanEvent = useCallback((e: PanGestureHandlerGestureEvent) => {
    const { translationX, translationY, state } = e.nativeEvent as any;
    // 增量
    const dx = translationX - lastTX.current;
    const dy = translationY - lastTY.current;
    lastTX.current = translationX;
    lastTY.current = translationY;
    if (dx !== 0 || dy !== 0) {
      webRef.current?.rotate(dx * ROTATE_SCALE, dy * ROTATE_SCALE);
    }
  }, []);

  const onPanBegin = useCallback(() => {
    lastTX.current = 0; lastTY.current = 0;
    // 露出控制条
    transientShowControls();
  }, [transientShowControls]);

  // 尺寸
  const icon24 = scaleFont(24);
  const icon40 = scaleFont(40);

  return (
    <>
      <View className="w-full relative ">
        {/* 不遮挡手势 */}
        <ViewShot ref={viewRef} pointerEvents="box-none">
          <Web360
            ref={webRef}
            uri={currentSourceUrl}
            muted={!voice}
            autoPlay
            backgroundColor="#000"
            height={scaleFont(221)}
            onReady={() => setIsLoading(false)}
            onPlayingChange={(p)=> setIsPlaying(p)}
            onDuration={(d)=> onDurationChange?.(Math.floor(d))}
            onProgress={(sec)=>{
              const now = Date.now();
              if (now - lastEmitRef.current >= 1000) { lastEmitRef.current = now; onProgress?.(Math.floor(sec)); }
            }}
            onSnapshot={async (dataUrl) => {
              try {
                if (!dataUrl || !dataUrl.startsWith('data:image')) return;
                const base64 = dataUrl.split(',')[1];
                const fileUri = FileSystem.cacheDirectory + `snapshot_${Date.now()}.png`;
                await FileSystem.writeAsStringAsync(fileUri, base64, { encoding: FileSystem.EncodingType.Base64 });

                const asset = await MediaLibrary.createAssetAsync(fileUri);
                let album = await MediaLibrary.getAlbumAsync('expoGo');
                if (!album) await MediaLibrary.createAlbumAsync('expoGo', asset, false);
                else await MediaLibrary.addAssetsToAlbumAsync([asset], album, false);

                setSnapshotUri(fileUri);
                setTimeout(() => setSnapshotUri(''), 2000);
              } catch (err) { console.log('保存图片失败：', err); }
            }}
          />
        </ViewShot>

        {/* 手势层：铺满 WebView，上层捕获拖动 → rotate */}
        <PanGestureHandler
          onGestureEvent={onPanEvent}
          onBegan={onPanBegin}
          onActivated={onPanBegin}
        >
          <View
            // 透明手势层，别盖住按钮：zIndex 2；按钮用 zIndex 3
            style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, zIndex: 2, backgroundColor: 'transparent' }}
          />
        </PanGestureHandler>

        {isLoading && (
          <View style={styles.loadingOverlay}>
            <ActivityIndicator size="small" />
          </View>
        )}

        {showNowStr && (
          <Text
            className="absolute top-5 right-6 z-3 justify-center text-white text-xs font-bold font-['Roboto'] [text-shadow:_0px_1px_3px_rgb(0_0_0_/_0.25)]"
            style={{ fontSize: sizes.videoTextSize }}
          >
            {nowStr}
          </Text>
        )}

        {/* 左：-10s（zIndex 3 高于手势层） */}
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => handleSeek(-10000)}
          style={{
            position: 'absolute',
            left: '35%', top: '50%',
            width: icon24, height: icon24, zIndex: 3,
            transform: [{ translateX: -icon24/2 }, { translateY: -icon24/2 }],
          }}>
          <L10Icon width={icon24} height={icon24}/>
        </TouchableOpacity>

        {/* 中：播放/暂停 */}
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={handleTogglePlay}
          style={{
            position: 'absolute',
            left: '50%', top: '50%',
            width: icon40, height: icon40, zIndex: 3,
            transform: [{ translateX: -icon40*0.4 }, { translateY: -icon40/2 }],
          }}>
          {isPlaying ? <PauseIcon width={icon40} height={icon40}/> : <PlayIcon width={icon40} height={icon40}/>}
        </TouchableOpacity>

        {/* 右：+10s */}
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => handleSeek(10000)}
          style={{
            position: 'absolute',
            left: '65%', top: '50%',
            width: icon24, height: icon24, zIndex: 3,
            transform: [{ translateX: -icon24*0.6 }, { translateY: -icon24/2 }],
          }}>
          <R10Icon width={icon24} height={icon24}/>
        </TouchableOpacity>

        {showHandleBtn ? (
          <View style={{
            position: 'absolute',
            left: 0, right: 0,
            bottom: sizes.bottomBarBottom,
            height: sizes.bottomBarHeight,
            zIndex: 3,
            paddingHorizontal: sizes.bottomBarPadding,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <TouchableOpacity onPress={() => { const next = !voice; setVoice(next); webRef.current?.setMuted(!next); onMuteChange?.(!next); }} style={{ width: sizes.iconWH, height: sizes.iconWH }}>
              {voice ? <VoiceaIcona width={sizes.iconWH} height={sizes.iconWH}/> : <VoiceaIcon width={sizes.iconWH} height={sizes.iconWH}/>}
            </TouchableOpacity>

            <TouchableOpacity onPress={takeSnapshot} style={{ width: scaleFont(24), height: scaleFont(20) }}>
              <CameraIcon/>
            </TouchableOpacity>

            <TouchableOpacity onPress={()=>{/* 可绑定额外漫游/旋转 */}} style={{ width: sizes.iconWH, height: sizes.iconWH }}>
              <MoM2x width={sizes.iconWH} height={sizes.iconWH}/>
            </TouchableOpacity>

            <TouchableOpacity onPress={()=>router.push('/camera/fullscreen')} style={{ width: sizes.iconWH, height: sizes.iconWH }}>
              <FullScreenIcon width={sizes.iconWH} height={sizes.iconWH}/>
            </TouchableOpacity>
          </View>
        ) : null}
      </View>

      {/* 截图缩略图 */}
      {snapshotUri ? (
        <View style={{
          position: 'absolute',
          width: scaleFont(84),
          height: scaleFont(48),
          top: scaleFont(54),
          left: scaleFont(16),
          zIndex: 4
        }}>
          <Image className="w-full h-full z-1" size="none" source={snapshotUri} alt="image" />
        </View>
      ) : null}
    </>
  );
}

const styles = StyleSheet.create({
  loadingOverlay: {
    position: 'absolute', left: 0, right: 0, top: 0, bottom: 0,
    alignItems: 'center', justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.25)', zIndex: 5,
  },
});

const VideoBox = React.forwardRef<VideoBoxRef, VideoBoxProps>(VideoBoxInner);
export default React.memo(VideoBox);
