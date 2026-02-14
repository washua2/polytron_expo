import { useCallback, useEffect, useMemo, useRef } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import type { Video } from 'expo-av';
import { VideoManager } from './VideoManager';

export type UseVideoLifecycleOptions = {
    key: string; // 唯一标识（如路由+索引）
    autoPlay?: boolean;
    retry?: { maxAttempts: number; backoffMs: number };
};

/**
 * 管理单个 <Video> 的注册、焦点播放、卸载暂停、错误重试。
 */
export function useVideoLifecycle(ref: React.RefObject<Video>, options: UseVideoLifecycleOptions) {
    const { key, autoPlay = true, retry = { maxAttempts: 2, backoffMs: 800 } } = options;
    const attemptsRef = useRef(0);
    const retryTimerRef = useRef<NodeJS.Timeout | null>(null);
    const isLoadedRef = useRef(false);

    // 注册/反注册
    useEffect(() => {
        if (ref.current) {
            VideoManager.register(key, ref.current);
        }
        return () => {
            if (retryTimerRef.current) {
                clearTimeout(retryTimerRef.current);
            }
            VideoManager.pause(key).finally(() => {
                VideoManager.unregister(key);
            });
        };
    }, [key, ref]);

    // 焦点时请求播放，失焦时暂停
    useFocusEffect(
        useCallback(() => {
            if (autoPlay && isLoadedRef.current) {
                VideoManager.requestPlay(key);
            }
            return () => {
                VideoManager.pause(key);
            };
        }, [key, autoPlay])
    );

    const onLoad = useCallback(() => {
        attemptsRef.current = 0;
        isLoadedRef.current = true;
        if (autoPlay) {
            VideoManager.requestPlay(key);
        }
    }, [key, autoPlay]);

    const onError = useCallback((e: any) => {
        attemptsRef.current += 1;
        if (attemptsRef.current <= retry.maxAttempts) {
            const wait = retry.backoffMs * attemptsRef.current;
            if (retryTimerRef.current) clearTimeout(retryTimerRef.current);
            retryTimerRef.current = setTimeout(() => {
                VideoManager.pause(key).finally(() => VideoManager.requestPlay(key));
            }, wait);
        }
        // 这里不抛出，交给上层按需 toast
        // console.warn('Video error', e);
    }, [key, retry.maxAttempts, retry.backoffMs]);

    return useMemo(() => ({ onLoad, onError }), [onLoad, onError]);
}


