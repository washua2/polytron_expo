import React from 'react';
import { View, ScrollView } from 'react-native';
import Skeleton, { SkeletonText } from '@/components/ui/skeleton';
import { scaleFont } from '@/styles/common';

interface LiveListSkeletonProps {
  columns?: number;
  itemCount?: number;
}

const LiveListSkeleton: React.FC<LiveListSkeletonProps> = ({ 
  columns = 1, 
  itemCount = 6 
}) => {
  const renderSkeletonItem = () => (
    <View
      className="bg-white rounded-2xl mb-4 overflow-hidden"
      style={{
        marginHorizontal: scaleFont(4),
        marginBottom: scaleFont(16),
      }}
    >
      {/* 视频区域骨架 */}
      <Skeleton
        width="100%"
        height={scaleFont(200)}
        borderRadius={0}
      />
      
      {/* 内容区域骨架 */}
      <View style={{ padding: scaleFont(16) }}>
        {/* 标题骨架 */}
        <SkeletonText
          lines={1}
          width="70%"
          height={scaleFont(16)}
          style={{ marginBottom: scaleFont(8) }}
        />
        
        {/* 描述骨架 */}
        <SkeletonText
          lines={2}
          width="100%"
          height={scaleFont(12)}
          style={{ marginBottom: scaleFont(12) }}
        />
        
        {/* 底部信息骨架 */}
        <View className="flex-row justify-between items-center">
          <SkeletonText
            lines={1}
            width="40%"
            height={scaleFont(12)}
          />
          <SkeletonText
            lines={1}
            width="30%"
            height={scaleFont(12)}
          />
        </View>
      </View>
    </View>
  );

  if (columns === 1) {
    return (
      <ScrollView 
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        className="w-full h-full"
        style={{ zIndex: 1 }}
      >
        <View style={{ paddingBottom: scaleFont(120) }}>
          {Array.from({ length: itemCount }).map((_, index) => (
            <View key={index}>
              {renderSkeletonItem()}
            </View>
          ))}
        </View>
      </ScrollView>
    );
  }

  // 多列布局的骨架屏
  return (
    <ScrollView 
      showsVerticalScrollIndicator={false}
      showsHorizontalScrollIndicator={false}
      className="w-full h-full"
      style={{ zIndex: 1 }}
    >
      <View 
        className="flex-row flex-wrap justify-between"
        style={{ paddingBottom: scaleFont(120) }}
      >
        {Array.from({ length: itemCount }).map((_, index) => (
          <View
            key={index}
            style={{
              width: columns === 2 ? '48%' : '31%',
              marginBottom: scaleFont(16),
            }}
          >
            <View
              className="bg-white rounded-2xl overflow-hidden"
              style={{ marginHorizontal: scaleFont(2) }}
            >
              {/* 视频区域骨架 */}
              <Skeleton
                width="100%"
                height={scaleFont(120)}
                borderRadius={0}
              />
              
              {/* 内容区域骨架 */}
              <View style={{ padding: scaleFont(12) }}>
                <SkeletonText
                  lines={1}
                  width="80%"
                  height={scaleFont(14)}
                  style={{ marginBottom: scaleFont(6) }}
                />
                <SkeletonText
                  lines={1}
                  width="60%"
                  height={scaleFont(10)}
                />
              </View>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

export default LiveListSkeleton;
