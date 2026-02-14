import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import NoDataSvg from '@/assets/images/common/NoData.svg'
import {scaleFont} from "@/styles/common";


interface NoDataProps {
  /** 提示文字，默认为"暂无数据" */
  text?: string;
  /** 图标大小，默认为120 */
  iconSize?: number;
  /** 文字样式 */
  textStyle?: any;
  /** 容器样式 */
  containerStyle?: any;
  /** 是否显示图标，默认为true */
  showIcon?: boolean;
}

const NoData: React.FC<NoDataProps> = ({
  text = 'No data available',
  iconSize = scaleFont(120),
  textStyle,
  containerStyle,
  showIcon = true,
}) => {
  return (
    <View style={[styles.container, containerStyle]}>
      {showIcon && (
        <View style={styles.iconContainer}>
          <NoDataSvg width={iconSize} height={iconSize}></NoDataSvg>
        </View>
      )}
      <Text style={[styles.text, textStyle]}>
        {text}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  iconContainer: {
    marginBottom: 16,
  },
  text: {
    fontSize: scaleFont(14),
    color: '#99A3B6',
    textAlign: 'center',
  },
});

export default NoData;
