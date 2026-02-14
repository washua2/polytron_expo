// context/AppContext.js
import React, { createContext, useReducer, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// 初始状态
const initialState = {
    user: null,
    theme: 'light',
    cart: [],
    isLoading: false,
    isHasDevice: false,
    isLoggedIn: false,
    authError: null,
    isHydrated: false, // 新增：用于标记状态是否已从存储中恢复
    devices: [], // 新增：设备列表
};

// 存储键名
const STORAGE_KEYS = {
    APP_STATE: 'app_state',
    USER_TOKEN: 'user_token',
    USER_DATA: 'user_data',
};

// 创建上下文
const AppContext = createContext();

// reducer 函数
const appReducer = (state, action) => {
    switch (action.type) {
        case 'HYDRATE_STATE':
            return {
                ...state,
                ...action.payload,
                isHydrated: true,
                isLoading: false,
            };

        case 'LOGIN_START':
            return {
                ...state,
                isLoading: true,
                authError: null,
                isHasDevice: true, // 登录时设置为有设备
                devices: [
                    {
                        id: 1,
                        name: '默认摄像头',
                        type: 'camera',
                        status: 'online',
                        location: '客厅',
                        lastSeen: new Date().toISOString(),
                    },
                    {
                        id: 2,
                        name: '门禁摄像头',
                        type: 'camera',
                        status: 'online',
                        location: '门口',
                        lastSeen: new Date().toISOString(),
                    }
                ], // 登录时设置默认设备列表
            };

        case 'LOGIN_SUCCESS':
            return {
                ...state,
                isLoading: false,
                user: action.payload.user,
                isLoggedIn: true,
                authError: null,
            };

        case 'LOGIN_FAILURE':
            return {
                ...state,
                isLoading: false,
                authError: action.payload,
                isLoggedIn: false,
                user: null,
            };

        case 'LOGOUT':
            return {
                ...initialState,
                isHydrated: true, // 保持 hydrated 状态
                theme: state.theme, // 保留主题设置
            };

        case 'SET_THEME':
            return { ...state, theme: action.payload };

        case 'ADD_TO_CART':
            return {
                ...state,
                cart: [...state.cart, action.payload]
            };

        case 'UPDATE_CART':
            return {
                ...state,
                cart: action.payload,
            };

        case 'CLEAR_AUTH_ERROR':
            return { ...state, authError: null };

        case 'SET_LOADING':
            return { ...state, isLoading: action.payload };

        case 'SET_HAS_DEVICE':
            return { ...state, isHasDevice: action.payload };

        case 'ADD_DEVICE':
            return { 
                ...state, 
                isHasDevice: true,
                devices: [...(state.devices || []), action.payload]
            };

        default:
            return state;
    }
};

// 持久化相关的工具函数
const storageUtils = {
    // 保存整个状态到 AsyncStorage
    saveState: async (state) => {
        try {
            const stateToSave = {
                user: state.user,
                theme: state.theme,
                cart: state.cart,
                isLoggedIn: state.isLoggedIn,
                isHasDevice: state.isHasDevice,
                devices: state.devices,
            };

            await AsyncStorage.setItem(STORAGE_KEYS.APP_STATE, JSON.stringify(stateToSave));

            // 同时单独保存用户数据和token，便于快速访问
            if (state.user) {
                await AsyncStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(state.user));
                if (state.user.token) {
                    await AsyncStorage.setItem(STORAGE_KEYS.USER_TOKEN, state.user.token);
                }
            } else {
                await AsyncStorage.removeItem(STORAGE_KEYS.USER_DATA);
                await AsyncStorage.removeItem(STORAGE_KEYS.USER_TOKEN);
            }

            console.log('状态保存成功');
        } catch (error) {
            console.error('保存状态失败:', error);
        }
    },

    // 从 AsyncStorage 加载状态
    loadState: async () => {
        try {
            const savedState = await AsyncStorage.getItem(STORAGE_KEYS.APP_STATE);
            return savedState ? JSON.parse(savedState) : null;
        } catch (error) {
            console.error('加载状态失败:', error);
            return null;
        }
    },

    // 清除所有存储的状态
    clearState: async () => {
        try {
            await AsyncStorage.multiRemove([
                STORAGE_KEYS.APP_STATE,
                STORAGE_KEYS.USER_DATA,
                STORAGE_KEYS.USER_TOKEN,
            ]);
            console.log('状态清除成功');
        } catch (error) {
            console.error('清除状态失败:', error);
        }
    },

    // 快速检查用户是否登录（用于路由保护）
    checkAuthStatus: async () => {
        try {
            const token = await AsyncStorage.getItem(STORAGE_KEYS.USER_TOKEN);
            return !!token;
        } catch (error) {
            console.error('检查认证状态失败:', error);
            return false;
        }
    },
};

// 异步 action 创建函数
export const authActions = {
    login: async (dispatch, credentials) => {
        try {
            dispatch({ type: 'LOGIN_START' });

            // 模拟 API 调用
            await new Promise(resolve => setTimeout(resolve, 1500));

            // 模拟登录验证
            if (credentials.email === 'user@example.com' && credentials.password === 'password123') {
                const userData = {
                    id: 1,
                    name: '张三',
                    email: credentials.email,
                    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
                    token: `mock-jwt-token-${Date.now()}`,
                    lastLogin: new Date().toISOString(),
                };

                dispatch({ type: 'LOGIN_SUCCESS', payload: { user: userData } });
                return { success: true, data: userData };
            } else {
                throw new Error('邮箱或密码错误');
            }
        } catch (error) {
            dispatch({
                type: 'LOGIN_FAILURE',
                payload: error.message
            });
            return { success: false, error: error.message };
        }
    },

    logout: async (dispatch) => {
        try {
            dispatch({ type: 'SET_LOADING', payload: true });

            // 模拟退出登录的API调用
            await new Promise(resolve => setTimeout(resolve, 500));

            // 清除本地存储
            await storageUtils.clearState();

            dispatch({ type: 'LOGOUT' });
        } catch (error) {
            console.error('退出登录失败:', error);
            dispatch({ type: 'SET_LOADING', payload: false });
        }
    },

    clearError: (dispatch) => {
        dispatch({ type: 'CLEAR_AUTH_ERROR' });
    }
};

// 上下文提供者组件
export const AppProvider = ({ children }) => {
    const [state, dispatch] = useReducer(appReducer, initialState);

    // 应用启动时从存储加载状态
    useEffect(() => {
        const loadPersistedState = async () => {
            try {
                const savedState = await storageUtils.loadState();

                if (savedState) {
                    dispatch({
                        type: 'HYDRATE_STATE',
                        payload: savedState,
                    });
                    console.log('状态恢复成功:', savedState);
                } else {
                    dispatch({
                        type: 'HYDRATE_STATE',
                        payload: { isHydrated: true },
                    });
                }
            } catch (error) {
                console.error('恢复状态失败:', error);
                dispatch({
                    type: 'HYDRATE_STATE',
                    payload: { isHydrated: true },
                });
            }
        };

        loadPersistedState();
    }, []);

    // 状态变化时自动保存到存储
    useEffect(() => {
        if (state.isHydrated) {
            storageUtils.saveState(state);
        }
    }, [state.user, state.theme, state.cart, state.isLoggedIn, state.isHydrated, state.isHasDevice, state.devices]);

    return (
        <AppContext.Provider value={{ state, dispatch, authActions, storageUtils }}>
            {children}
        </AppContext.Provider>
    );
};

// 自定义 hook
export const useAppContext = () => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useAppContext must be used within an AppProvider');
    }
    return context;
};
