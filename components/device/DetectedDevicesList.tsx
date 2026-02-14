import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { SvgXml } from "react-native-svg";
import { scaleFont } from "@/styles/common";
import DeviceCard from './DeviceCard';

interface DetectedDevicesListProps {
  deviceCount: number;
  isSelectBox: boolean;
  isSelected: boolean;
  onToggleSelectBox: () => void;
  onSelectDevice: () => void;
  onAddDevice: () => void;
  onCancel: () => void;
  onConfirm: () => void;
}

const DetectedDevicesList: React.FC<DetectedDevicesListProps> = React.memo(({
  deviceCount,
  isSelectBox,
  isSelected,
  onToggleSelectBox,
  onSelectDevice,
  onAddDevice,
  onCancel,
  onConfirm
}) => {
  return (
    <View
      className="bg-white "
      style={{
        width: '100%',
        borderRadius: scaleFont(20),
        marginTop: scaleFont(12),
        padding: scaleFont(16)
      }}
    >
      <View className="flex-row items-center justify-between">
        <Text
          className="justify-center text-gray-900 text-base font-bold font-['Roboto']"
          style={{
            fontSize: scaleFont(16)
          }}
        >
          Detected devices: {deviceCount}
        </Text>
        <View className="flex-row items-center gap-1">
          <TouchableOpacity onPress={onToggleSelectBox}>
            <Text
              className="flex-row items-center justify-center text-blue-600 font-bold font-['Roboto']"
              style={{
                fontSize: scaleFont(14)
              }}
            >
              Bulk Add
            </Text>
          </TouchableOpacity>

          <View style={{
            width: scaleFont(10),
            height: scaleFont(10),
          }}>
            <SvgXml xml='<svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g clip-path="url(#clip0_1_30050)">
                <path d="M5.66821 8.7006C5.66821 9.0694 5.36921 9.36837 5.00079 9.36837C4.6316 9.36837 4.33261 9.0694 4.33261 8.7006V1.28888C4.33261 0.920091 4.6316 0.621094 5.00079 0.621094C5.36921 0.621094 5.66821 0.920081 5.66821 1.28888V8.7006ZM8.70643 4.32696C9.0756 4.32696 9.37458 4.62595 9.37458 4.99475C9.37458 5.36354 9.0756 5.66253 8.70643 5.66253H1.29441C0.925963 5.66253 0.626953 5.36354 0.626953 4.99475C0.626953 4.62595 0.925953 4.32696 1.29441 4.32696H8.70643Z" fill="#0065FD"/>
              </g>
              <defs>
                <clipPath id="clip0_1_30050">
                  <rect width="10" height="10" fill="white"/>
                </clipPath>
              </defs>
            </svg>' width="100%" height="100%"/>
          </View>
        </View>
      </View>

      <DeviceCard
        deviceName="RAIDEN"
        serialNumber="GA0334962"
        isSelected={isSelected}
        isSelectBox={isSelectBox}
        onSelect={onSelectDevice}
        onAdd={onAddDevice}
      />

      {!isSelectBox && (
        <View 
          className="flex w-full flex-row items-center justify-between gap-2 mt-6"
          style={{
            marginTop: scaleFont(30)
          }}
        >
          <TouchableOpacity
            className="w-36 h-11 relative bg-slate-100 rounded-full items-center justify-center"
            style={{
              width: scaleFont(36, 4),
              height: scaleFont(11, 4)
            }}
            onPress={onCancel}
          >
            <Text
              className="justify-center text-gray-900 text-base font-bold font-['Roboto']"
              style={{
                fontSize: scaleFont(16)
              }}
            >
              Cancel
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            className="w-36 h-11 relative bg-gray-900 rounded-full items-center justify-center"
            style={{
              width: scaleFont(36, 4),
              height: scaleFont(11, 4)
            }}
            onPress={onConfirm}
          >
            <Text
              className="text-center justify-center text-base-primary-foreground text-white font-bold font-['Roboto']"
              style={{
                fontSize: scaleFont(16)
              }}
            >
              Confirm
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
});

DetectedDevicesList.displayName = 'DetectedDevicesList';

export default DetectedDevicesList;
