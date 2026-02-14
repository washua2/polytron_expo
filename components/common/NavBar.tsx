import React, {ReactNode} from 'react';
import {
    Platform,
    TouchableOpacity,
    ViewStyle,
    TextStyle,
    TextInput,
    View,
    Text,
    SafeAreaView
} from 'react-native';
import Constants from 'expo-constants';
import {router} from 'expo-router';
import {scaleFont} from '@/styles/common';
import {ArrowLeft, Search, X} from 'lucide-react-native';
import BackIcon from "@/assets/icons/BackIcon";

// 类型定义
export interface SimpleNavBarProps {
    // 左侧配置
    leftConfig?: {
        show?: boolean;
        icon?: ReactNode;
        onPress?: () => void;
        customComponent?: ReactNode;
    };

    // 中间配置
    centerConfig?: {
        type: 'title' | 'search' | 'custom';
        title?: string;
        color?: string;
        searchConfig?: {
            placeholder?: string;
            value?: string;
            onChangeText?: (text: string) => void;
            onSearch?: (text: string) => void;
            onClear?: () => void;
            showClearButton?: boolean;
        };
        customComponent?: ReactNode;
    };

    // 右侧配置
    rightConfig?: {
        show?: boolean;
        icon?: ReactNode;
        onPress?: () => void;
        customComponent?: ReactNode;
    };

    // 样式配置
    style?: ViewStyle;
    titleStyle?: TextStyle;
    backgroundColor?: string;
    showSafeArea?: boolean;
    height?: number;

    // 其他配置
    showBorder?: boolean;
    borderColor?: string;
}

const SimpleNavBar: React.FC<SimpleNavBarProps> = ({
                                                       leftConfig = {show: true},
                                                       centerConfig,
                                                       rightConfig = {show: false},
                                                       style,
                                                       titleStyle,
                                                       backgroundColor = '#ffffff',
                                                       showSafeArea = true,
                                                       height = 56,
                                                       showBorder = false,
                                                       borderColor = '#e5e7eb',
                                                   }) => {
    // 默认返回处理
    const handleBack = () => {
        if (Platform.OS === 'web') {
            window.history.back();
        } else {
            if (router.canGoBack()) {
                router.back();
            } else{
                router.navigate('/tabs/tab1');
            }
        }
    };

    // 渲染左侧内容
    const renderLeft = () => {
        if (!leftConfig.show) {
            return <View style={{width: scaleFont(24), height: scaleFont(24)}}/>;
        }

        if (leftConfig.customComponent) {
            return leftConfig.customComponent;
        }

        return (
            <TouchableOpacity
                onPress={leftConfig.onPress || handleBack}
                style={{padding: scaleFont(4)}}
                activeOpacity={0.7}
            >
                {leftConfig.icon || (
                    <BackIcon/>
                )}
            </TouchableOpacity>
        );
    };

    // 渲染中间内容
    const renderCenter = () => {
        if (!centerConfig) {
            return <View style={{flex: 1}}/>;
        }

        switch (centerConfig.type) {
            case 'title':
                return (
                    <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
                        <Text
                        className="font-['Roboto']"
                            style={[
                                {
                                    fontSize: scaleFont(18),
                                    fontWeight: 'bold',
                                    color: centerConfig.color || '#111827',
                                    textAlign: 'center',
                                },
                                titleStyle,
                            ]}
                            numberOfLines={1}
                        >
                            {centerConfig.title || ''}
                        </Text>
                    </View>
                );

            case 'search':
                const searchConfig = centerConfig.searchConfig || {};
                return (
                    <View style={{flex: 1, flexDirection: 'row', alignItems: 'center'}}>
                        <View style={{
                            flex: 1,
                            flexDirection: 'row',
                            alignItems: 'center',
                            backgroundColor: '#f9fafb',
                            borderRadius: scaleFont(8),
                            paddingHorizontal: scaleFont(12),
                            height: scaleFont(36),
                        }}>
                            <Search size={scaleFont(16)} color="#6b7280"/>
                            <TextInput
                                style={{
                                    flex: 1,
                                    marginLeft: scaleFont(8),
                                    fontSize: scaleFont(14),
                                    color: '#374151',
                                }}
                                placeholder={searchConfig.placeholder || '搜索...'}
                                placeholderTextColor="#9ca3af"
                                value={searchConfig.value}
                                onChangeText={searchConfig.onChangeText}
                                onSubmitEditing={() => {
                                    if (searchConfig.onSearch && searchConfig.value) {
                                        searchConfig.onSearch(searchConfig.value);
                                    }
                                }}
                                returnKeyType="search"
                            />
                            {searchConfig.showClearButton && searchConfig.value && (
                                <TouchableOpacity
                                    onPress={searchConfig.onClear}
                                    style={{marginLeft: scaleFont(8)}}
                                >
                                    <X size={scaleFont(16)} color="#6b7280"/>
                                </TouchableOpacity>
                            )}
                        </View>
                    </View>
                );

            case 'custom':
                return (
                    <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
                        {centerConfig.customComponent}
                    </View>
                );

            default:
                return <View style={{flex: 1}}/>;
        }
    };

    // 渲染右侧内容
    const renderRight = () => {
        if (!rightConfig.show) {
            return <View style={{width: scaleFont(24), height: scaleFont(24)}}/>;
        }

        if (rightConfig.customComponent) {
            return rightConfig.customComponent;
        }

        return (
            <TouchableOpacity
                onPress={rightConfig.onPress}
                style={{padding: scaleFont(4)}}
                activeOpacity={0.7}
            >
                {rightConfig.icon}
            </TouchableOpacity>
        );
    };

    const navBarStyle: ViewStyle = {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        backgroundColor,
        height: scaleFont(height),
        paddingLeft: scaleFont(16),
        paddingRight: scaleFont(16),
        ...(showBorder && {
            borderBottomWidth: 1,
            borderBottomColor: borderColor,
        }),
    };

    const navBarContent = (
        <View style={[navBarStyle, style]}>
            {renderLeft()}
            {renderCenter()}
            {renderRight()}
        </View>
    );

    if (showSafeArea) {
        const safeAreaStyle: ViewStyle = {
            backgroundColor,
            paddingTop: Platform.OS === 'android' ? Constants.statusBarHeight : 0,
        };

        return (
            <SafeAreaView style={safeAreaStyle}>
                {navBarContent}
            </SafeAreaView>
        );
    }

    return navBarContent;
};

export default SimpleNavBar;
