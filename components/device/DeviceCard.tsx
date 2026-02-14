import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Image } from "@/components/ui/image";
import { scaleFont } from "@/styles/common";
import SelectIcon from "@/assets/images/common/SelectIcon";
import NoSelectIcon from "@/assets/images/common/NoSelectIcon";

interface DeviceCardProps {
  deviceName: string;
  serialNumber: string;
  isSelected: boolean;
  isSelectBox: boolean;
  onSelect: () => void;
  onAdd: () => void;
}

const DeviceCard: React.FC<DeviceCardProps> = React.memo(({
  deviceName,
  serialNumber,
  isSelected,
  isSelectBox,
  onSelect,
  onAdd
}) => {
  return (
    <View className="device-list" style={{
      paddingTop: scaleFont(32),
    }}>
      <View className="flex flex-row items-center justify-between">
        <View className="flex flex-row items-center" style={{
          gap: scaleFont(16),
        }}>
          <Image
            size="none"
            source={require('@/assets/images/device/raiden.png')}
            alt="image"
            className="w-[26px] h-[32px]"
            style={{
              width: scaleFont(26),
              height: scaleFont(32),
            }}
          />
          <View>
            <Text
              className="justify-center text-gray-900 text-sm font-bold font-['Roboto'] mt-1"
              style={{
                fontSize: scaleFont(14)
              }}
            >
              {deviceName}
            </Text>
            <Text
              className="justify-center text-slate-500 text-xs font-normal font-['Roboto']"
              style={{
                fontSize: scaleFont(12),
                marginTop: scaleFont(4)
              }}
            >
              Serial Number: {serialNumber}
            </Text>
          </View>
        </View>
        {isSelectBox ? (
          <TouchableOpacity 
            onPress={onAdd}
            className="h-8 px-4 py-1 bg-gray-900 rounded-full inline-flex justify-center items-center gap-2.5"
            style={{
              height: scaleFont(32),
              paddingRight: scaleFont(16),
              paddingLeft: scaleFont(16),
              paddingTop: scaleFont(8),
              paddingBottom: scaleFont(8),
            }}
          >
            <Text
              className="text-center text-white font-bold font-['Roboto']"
              style={{
                fontSize: scaleFont(14)
              }}
            >
              Add
            </Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity 
            onPress={onSelect}
            className="w-5 h-5"
            style={{
              width: scaleFont(20),
              height: scaleFont(20)
            }}
          >
            {isSelected ? <SelectIcon/> : <NoSelectIcon/>}
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
});

DeviceCard.displayName = 'DeviceCard';

export default DeviceCard;
