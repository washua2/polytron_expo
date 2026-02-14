import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Box } from "@/components/ui/box";
import { Image } from "@/components/ui/image";
import { scaleFont } from "@/styles/common";
import ScanIcon from "@/assets/images/device/ScanIcon";
import OtherIcon from "@/assets/images/device/OtherIcon";

interface ManualAddDevicesProps {
  onScanPress: () => void;
  onOtherPress: () => void;
}

const ManualAddDevices: React.FC<ManualAddDevicesProps> = React.memo(({
  onScanPress,
  onOtherPress
}) => {
  return (
    <>
      <View
        className="bg-white rounded-[20px]  flex-row items-center justify-center mt-3"
        style={{
          height: scaleFont(24, 4),
          marginTop: scaleFont(12),
          paddingRight: scaleFont(18),
          paddingLeft: scaleFont(18),
        }}
      >
        <TouchableOpacity className="flex-1 items-center" onPress={onScanPress}>
          <View className="w-[40px] h-[40px]" style={{
            width: scaleFont(40),
            height: scaleFont(40)
          }}>
            <ScanIcon />
          </View>
          <Text
            className="Title justify-center items-center bordertext-gray-900 font-normal font-['Roboto']"
            style={{
              fontSize: scaleFont(12),
              marginTop: scaleFont(5)
            }}
          >
            Scan to add
          </Text>
        </TouchableOpacity>
        <TouchableOpacity className="flex-1 items-center" onPress={onOtherPress}>
          <View className="w-[40px] h-[40px]" style={{
            width: scaleFont(40),
            height: scaleFont(40)
          }}>
            <OtherIcon />
          </View>
          <Text
            className="Title justify-center items-center text-gray-900 font-normal font-['Roboto']"
            style={{
              fontSize: scaleFont(12),
              marginTop: scaleFont(5)
            }}
          >
            Other platform devices
          </Text>
        </TouchableOpacity>
      </View>

      <View
        className="bg-white rounded-[20px]  pt-5 pl-4 pb-5 pr-4 mt-3"
      >
        <Text
          className="justify-center text-gray-900 font-bold font-['Roboto']"
          style={{
            fontSize: scaleFont(15)
          }}
        >
          Add devices manually
        </Text>
        <Text
          className="Title h-5 justify-center text-blue-600 font-normal font-['Roboto']"
          style={{
            fontSize: scaleFont(13)
          }}
        >
          Security
        </Text>

        <Box 
          className="flex-row flex-wrap justify-between" 
          style={{
            gap: scaleFont(14),
            marginTop: scaleFont(12)
          }}
        >
          {[3, 2, 1].map((digit, index) => (
            <Box
              key={index}
              className="max-w-[46%] h-14 bg-gray-50 rounded-[10px] flex-row items-center justify-start"
              style={{
                width: scaleFont(144),
                height: scaleFont(14, 4),
                gap: scaleFont(14),
                paddingLeft: scaleFont(14)
              }}
            >
              <Image
                size="none"
                source={require('@/assets/images/device/raiden.png')}
                alt="image"
                className="w-[21px] h-[26px]"
                style={{
                  width: scaleFont(21),
                  height: scaleFont(26)
                }}
              />
              <Text
                className="text-gray-900 text-xs font-bold font-['Roboto']"
              >
                RAIDEN
              </Text>
            </Box>
          ))}
        </Box>
      </View>
    </>
  );
});

ManualAddDevices.displayName = 'ManualAddDevices';

export default ManualAddDevices;
