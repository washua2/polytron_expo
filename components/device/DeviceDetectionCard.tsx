import React from 'react';
import { View, Text } from 'react-native';
import { Box } from "@/components/ui/box";
import { Image } from "@/components/ui/image";
import { scaleFont } from "@/styles/common";
import DeviceImg from "@/assets/images/device/DeviceImg";

const DeviceDetectionCard: React.FC = React.memo(() => {
  return (
    <View
      data-layer="Rectangle 8"
      className="Rectangle8 bg-white rounded-[20px]  pt-5 pl-4 pb-5 pr-4 mt-4"
    >
      <Text
        data-layer="Title"
        className="justify-center text-gray-900 text-base font-bold font-['Roboto']"
        style={{
          fontSize: scaleFont(16)
        }}
      >
        Discover nearby devices
      </Text>
      <Text
        data-layer=""
        className="justify-center text-blue-600 font-normal font-['Roboto']"
        style={{
          fontSize: scaleFont(13),
          marginTop: scaleFont(8)
        }}
      >
        Auto-detecting nearby devices...
      </Text>
      <Box className="items-center justify-center">
        <View 
          className="w-[93px] h-[120px]" 
          style={{
            width: scaleFont(93),
            height: scaleFont(120)
          }}
        >
          <DeviceImg />
        </View>
      </Box>

      <View className="items-center justify-center w-full">
        <Text
          data-layer=""
          className="text-center justify-center text-slate-500 font-normal font-['Roboto'] leading-tight tracking-tight mt-[12px] pl-3 pr-3"
          style={{
            fontSize: scaleFont(13),
            width: scaleFont(252)
          }}
        >
          Place the phone as close to the target device as possible.
        </Text>
      </View>
    </View>
  );
});

DeviceDetectionCard.displayName = 'DeviceDetectionCard';

export default DeviceDetectionCard;
