import React, {useState, useMemo, useCallback, useEffect} from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
} from 'react-native';
import {router} from "expo-router";
import {scaleFont} from "@/styles/common";
import {Input, InputField, InputSlot} from "@/components/ui/input";
import SearchIcon from "@/assets/icons/SearchIcon";
import CustomNavBar from "@/components/common/NavBar";
import {debounce, throttle} from "@/utils/debounceThrottle";
import OkIcon from "@/assets/images/common/OkIcon.svg";
import {back} from "@/utils";

// 类型定义
interface SceneItem {
    id: string;
    name: string;
    category?: string;
}

interface AddSceneProps {}

// 常量定义
const COLORS = {
    background: '#ffffff',
    primary: '#121A26',
    secondary: '#F9FAFB',
    text: '#121A26',
    placeholder: '#9ca3af',
    border: '#e5e7eb',
} as const;

const SIZES = {
    inputHeight: 56,
    itemHeight: 60,
    borderRadius: 20,
    iconSize: 24,
} as const;

export default function AddScene({}: AddSceneProps) {
    // 状态管理
    const [searchText, setSearchText] = useState('');
    const [isSearching, setIsSearching] = useState(false);
    const [error, setError] = useState<string | null>(null);
    
    // 推荐场景数据
    const recommendedScenes: SceneItem[] = [
        { id: '1', name: 'Restaurant', category: 'Food & Dining' },
        { id: '2', name: 'Office', category: 'Home' },
        { id: '3', name: 'Workshop', category: 'Home' },
        { id: '4', name: 'Backyard', category: 'Home' },
    ];

    // 过滤后的场景列表
    const filteredScenes = useMemo(() => {
        if (!searchText.trim()) {
            return recommendedScenes;
        }
        return recommendedScenes.filter(scene =>
            scene.name.toLowerCase().includes(searchText.toLowerCase()) ||
            scene.category?.toLowerCase().includes(searchText.toLowerCase())
        );
    }, [searchText, recommendedScenes]);

    // 使用防抖优化搜索处理，避免频繁API调用
    const debouncedSearch = useCallback(debounce(async (searchValue: string) => {
        if (!searchValue.trim()) {
            setError('请输入搜索内容');
            return;
        }
        
        try {
            setIsSearching(true);
            setError(null);
            // 这里可以添加实际的搜索API调用
            console.log('搜索内容:', searchValue);
            await new Promise(resolve => setTimeout(resolve, 500)); // 模拟搜索延迟
        } catch (err) {
            setError('搜索失败，请重试');
            console.error('搜索错误:', err);
        } finally {
            setIsSearching(false);
        }
    }, 500), []);

    // 搜索处理
    const handleSearch = useCallback(() => {
        debouncedSearch(searchText);
    }, [searchText, debouncedSearch]);

    // 使用节流优化场景选择操作
    const handleSelectScene = useCallback(throttle((scene: SceneItem) => {
        console.log('选择场景:', scene);
        // 这里可以添加选择场景后的逻辑
        // 例如：导航到场景设置页面或保存场景
    }, 300), []);

    // 清空搜索
    const handleClearSearch = useCallback(() => {
        setSearchText('');
        setError(null);
    }, []);

    // 使用防抖优化搜索文本变化处理
    const debouncedSearchTextChange = useCallback(debounce((text: string) => {
        if (error) {
            setError(null);
        }
    }, 300), [error]);

    // 处理搜索文本变化
    const handleSearchTextChange = useCallback((text: string) => {
        setSearchText(text);
        debouncedSearchTextChange(text);
    }, [debouncedSearchTextChange]);

    // 渲染场景项
    const renderSceneItem = useCallback(({ item }: { item: SceneItem }) => (
        <TouchableOpacity
            style={styles.sceneItem}
            onPress={() => handleSelectScene(item)}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel={`选择场景 ${item.name}`}
        >
            <View style={styles.sceneItemContent}>
                <Text style={styles.sceneItemText}>{item.name}</Text>
                {/*{item.category && (*/}
                {/*    <Text style={styles.sceneItemCategory}>{item.category}</Text>*/}
                {/*)}*/}
            </View>
        </TouchableOpacity>
    ), [handleSelectScene]);

    // 渲染空状态
    const renderEmptyComponent = useCallback(() => (
        <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
                {searchText ? '未找到匹配的场景' : '暂无推荐场景'}
            </Text>
        </View>
    ), [searchText]);

    return (
        <View style={styles.container}>
            <CustomNavBar
                centerConfig={{
                    type: 'title',
                    title: 'Add a Scene',
                }}
                backgroundColor={COLORS.background}
                titleStyle={{ color: COLORS.primary }}
                leftConfig={{ show: true }}
                rightConfig={{
                  show: true,
                    icon: <TouchableOpacity onPress={()=> back()} className="w-6">
                        <OkIcon/>
                    </TouchableOpacity>,
                }}
                showBorder={false}
                borderColor={COLORS.border}
            />
            
            <View style={styles.contentContainer}>
                <Input
                    className="rounded-[36px] mt-4"
                    variant="outline"
                    size="md"
                    isDisabled={isSearching}
                    isInvalid={false}
                    isReadOnly={false}
                    style={styles.searchInput}
                >
                    <InputSlot className="pl-3">
                        <View style={styles.searchIconContainer}>
                            <SearchIcon />
                        </View>
                    </InputSlot>
                    <InputField
                        className="text-slate-400 text-sm font-normal font-['Roboto']"
                        placeholderClassName='test-slate-400'
                        placeholder="Please enter the scene name"
                        value={searchText}
                        style={styles.searchInputField}
                        onChangeText={handleSearchTextChange}
                        onSubmitEditing={handleSearch}
                        returnKeyType="search"
                        accessibilityLabel="搜索场景名称"
                        editable={!isSearching}
                    />
                </Input>

                <Text style={styles.sectionTitle}>
                    Recommended Scene Name
                </Text>
                
                {error && (
                    <View style={styles.errorContainer}>
                        <Text style={styles.errorText}>{error}</Text>
                    </View>
                )}
                
                {isSearching && (
                    <View style={styles.loadingContainer}>
                        <Text style={styles.loadingText}>搜索中...</Text>
                    </View>
                )}
            </View>

            <FlatList
                data={filteredScenes}
                renderItem={renderSceneItem}
                keyExtractor={(item) => item.id}
                style={styles.sceneList}
                contentContainerStyle={styles.sceneListContent}
                showsVerticalScrollIndicator={false}
                showsHorizontalScrollIndicator={false}
                ListEmptyComponent={renderEmptyComponent}
                getItemLayout={(_, index) => ({
                    length: scaleFont(SIZES.itemHeight + 12),
                    offset: scaleFont(SIZES.itemHeight + 12) * index,
                    index,
                })}
                removeClippedSubviews={true}
                maxToRenderPerBatch={10}
                windowSize={10}
            />
        </View>
    );
};


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    contentContainer: {
        paddingHorizontal: scaleFont(24),
    },
    searchInput: {
        height: scaleFont(SIZES.inputHeight),
        marginTop: scaleFont(16),
        borderColor: '#F3F4F6'
    },
    searchIconContainer: {
        width: scaleFont(SIZES.iconSize),
        height: scaleFont(SIZES.iconSize),
    },
    searchInputField: {
        fontSize: scaleFont(16),
    },
    sectionTitle: {
        fontWeight: 'bold',
        fontSize: scaleFont(18),
        color: COLORS.text,
        marginTop: scaleFont(24),
        paddingBottom: scaleFont(14),
    },
    sceneList: {
        flex: 1,
        paddingHorizontal: scaleFont(24),
    },
    sceneListContent: {
        paddingBottom: scaleFont(20),
    },
    sceneItem: {
        backgroundColor: COLORS.secondary,
        height: scaleFont(SIZES.itemHeight),
        borderRadius: scaleFont(SIZES.borderRadius),
        marginBottom: scaleFont(12),
        paddingHorizontal: scaleFont(20),
        justifyContent: 'center',
    },
    sceneItemContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    sceneItemText: {
        fontSize: scaleFont(16),
        fontWeight: 'bold',
        color: COLORS.text,
    },
    sceneItemCategory: {
        fontSize: scaleFont(12),
        color: COLORS.placeholder,
        marginLeft: scaleFont(8),
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: scaleFont(40),
    },
    emptyText: {
        fontSize: scaleFont(16),
        color: COLORS.placeholder,
        textAlign: 'center',
    },
    errorContainer: {
        backgroundColor: '#fef2f2',
        borderColor: '#fecaca',
        borderWidth: 1,
        borderRadius: scaleFont(8),
        padding: scaleFont(12),
        marginTop: scaleFont(12),
    },
    errorText: {
        color: '#dc2626',
        fontSize: scaleFont(14),
        textAlign: 'center',
    },
    loadingContainer: {
        backgroundColor: '#f0f9ff',
        borderColor: '#bae6fd',
        borderWidth: 1,
        borderRadius: scaleFont(8),
        padding: scaleFont(12),
        marginTop: scaleFont(12),
    },
    loadingText: {
        color: '#0369a1',
        fontSize: scaleFont(14),
        textAlign: 'center',
    },
});