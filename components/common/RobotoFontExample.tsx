import React from 'react';
import { View, Text } from 'react-native';

export default function RobotoFontExample() {
  return (
    <View className="p-4 space-y-4">
      <Text className="text-2xl font-roboto-thin text-typography-black">
        Roboto Thin (100)
      </Text>
      
      <Text className="text-2xl font-roboto-light text-typography-black">
        Roboto Light (300)
      </Text>
      
      <Text className="text-2xl font-roboto text-typography-black">
        Roboto Regular (400)
      </Text>
      
      <Text className="text-2xl font-roboto-medium text-typography-black">
        Roboto Medium (500)
      </Text>
      
      <Text className="text-2xl font-roboto-bold text-typography-black">
        Roboto Bold (700)
      </Text>
      
      <Text className="text-2xl font-roboto-black text-typography-black">
        Roboto Black (900)
      </Text>
      
      {/* 使用内联样式的方式 */}
      <Text style={{ fontFamily: 'Roboto-Regular' }} className="text-lg text-typography-gray">
        使用内联样式: Roboto Regular
      </Text>
      
      <Text style={{ fontFamily: 'Roboto-Bold' }} className="text-lg text-typography-gray">
        使用内联样式: Roboto Bold
      </Text>
    </View>
  );
}
