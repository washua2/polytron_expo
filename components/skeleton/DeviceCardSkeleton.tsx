import React from 'react';
import { View } from 'react-native';
import Skeleton, { SkeletonText } from '@/components/ui/skeleton';
import { scaleFont } from '@/styles/common';

interface DeviceCardSkeletonProps {
  style?: any;
}

const DeviceCardSkeleton: React.FC<DeviceCardSkeletonProps> = ({ style }) => {
  return (
    <View
      className="bg-white flex-1 min-w-[140px] max-w-[48%] w-[160px]"
      style={{
        width: scaleFont(160),
        height: scaleFont(160),
        marginTop: scaleFont(16),
        paddingLeft: scaleFont(20),
        paddingRight: scaleFont(20),
        paddingTop: scaleFont(16),
        paddingBottom: scaleFont(16),
        borderRadius: scaleFont(20),
        ...style
      }}
    >
      {/* 图标骨架 */}
      <Skeleton
        width={scaleFont(32)}
        height={scaleFont(32)}
        borderRadius={scaleFont(8)}
        style={{ marginBottom: scaleFont(8) }}
      />
      
      {/* 标题骨架 */}
      <SkeletonText
        lines={1}
        width="80%"
        height={scaleFont(14)}
        style={{ marginTop: scaleFont(8) }}
      />
      
      {/* 描述骨架 */}
      <SkeletonText
        lines={1}
        width="90%"
        height={scaleFont(10)}
        style={{ marginTop: scaleFont(4) }}
      />

      {/* 按钮骨架 */}
      <View
        className="items-center justify-center"
        style={{
          marginTop: scaleFont(16)
        }}
      >
        <Skeleton
          width={scaleFont(28, 4)}
          height={scaleFont(8, 4)}
          borderRadius={scaleFont(14, 2)}
        />
      </View>
    </View>
  );
};

export default DeviceCardSkeleton;
