import type { Video } from 'expo-av';

type VideoKey = string;

/**
 * 全局视频并发/资源管理：
 * - 限制同时解码播放数量（默认 2）
 * - 统一暂停/恢复
 * - 组件卸载时释放引用
 */
class VideoManagerImpl {
    private maxConcurrent: number;
    private playingSet: Set<VideoKey> = new Set();
    private keyToRef: Map<VideoKey, Video> = new Map();

    constructor(maxConcurrent = 2) {
        this.maxConcurrent = maxConcurrent;
    }

    register(key: VideoKey, ref: Video | null | undefined) {
        if (!key || !ref) return;
        this.keyToRef.set(key, ref);
    }

    unregister(key: VideoKey) {
        this.keyToRef.delete(key);
        this.playingSet.delete(key);
    }

    async requestPlay(key: VideoKey) {
        if (!this.keyToRef.has(key)) return;
        // 如果超过并发，先暂停最早的一个
        while (this.playingSet.size >= this.maxConcurrent) {
            const first = this.playingSet.values().next().value as VideoKey | undefined;
            if (!first) break;
            await this.pause(first);
        }
        this.playingSet.add(key);
        const ref = this.keyToRef.get(key);
        try {
            await ref?.setStatusAsync({ shouldPlay: true });
        } catch (e) {
            // 组件未加载或已卸载时可能抛错，吞掉并从playingSet移除
            this.playingSet.delete(key);
        }
    }

    async pause(key: VideoKey) {
        const ref = this.keyToRef.get(key);
        if (!ref) return;
        try {
            await ref.setStatusAsync({ shouldPlay: false });
        } catch (e) {
            // ignore
        }
        this.playingSet.delete(key);
    }

    async pauseAll() {
        const tasks: Promise<any>[] = [];
        for (const key of [...this.playingSet]) {
            tasks.push(this.pause(key));
        }
        await Promise.allSettled(tasks);
    }

    async resumeVisible(keysInView: VideoKey[]) {
        // 只恢复可见的，遵守并发上限
        for (const key of keysInView) {
            if (this.playingSet.size >= this.maxConcurrent) break;
            await this.requestPlay(key);
        }
    }
}

export const VideoManager = new VideoManagerImpl();

export type { VideoKey };


