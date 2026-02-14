import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';
import AsyncStorage from '@react-native-async-storage/async-storage';

import en from '@/locales/en.json';
import zh from '@/locales/zh.json';
import fr from '@/locales/fr.json';
import ru from '@/locales/ru.json';
import id from '@/locales/id.json';
import ja from '@/locales/ja.json';
import de from '@/locales/de.json';
import nl from '@/locales/nl.json';

export const LANGUAGE_PERSIST_KEY = '@app_language';

// 语言资源
export const resources = {
    en: { translation: en },
    zh: { translation: zh },
    fr: { translation: fr },
    ru: { translation: ru },
    id: { translation: id },
    ja: { translation: ja },
    de: { translation: de },
    nl: { translation: nl },
};

function mapSystemLocaleToSupported(locale: string): keyof typeof resources {
    const lower = locale.toLowerCase();
    if (lower.startsWith('zh')) return 'zh';
    if (lower.startsWith('fr')) return 'fr';
    if (lower.startsWith('ru')) return 'ru';
    if (lower.startsWith('id')) return 'id';
    if (lower.startsWith('ja')) return 'ja';
    if (lower.startsWith('de')) return 'de';
    if (lower.startsWith('nl')) return 'nl';
    return 'en';
}

export async function detectInitialLanguage(): Promise<keyof typeof resources> {
    try {
        const persisted = await AsyncStorage.getItem(LANGUAGE_PERSIST_KEY);
        if (persisted && resources[persisted as keyof typeof resources]) {
            return persisted as keyof typeof resources;
        }
    } catch {}
    // 默认返回英文，不跟随系统语言
    return 'en';
}

let isInitialized = false;

export async function ensureI18nInitialized(): Promise<void> {
    if (isInitialized) return;
    const lng = await detectInitialLanguage();
    await i18n
        .use(initReactI18next)
        .init({
            compatibilityJSON: 'v4',
            resources,
            lng,
            fallbackLng: 'en',
            interpolation: { escapeValue: false },
            returnNull: false,
        });
    isInitialized = true;
}

// 立即触发（无需等待调用方）
// 调用方也可显式 await ensureI18nInitialized()
void ensureI18nInitialized();

export default i18n;


