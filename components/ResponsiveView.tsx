// components/ResponsiveView.tsx
import React from 'react';
import { View, ViewProps } from 'react-native';
import { useResponsiveTailwind } from '../hooks/useResponsiveTailwind';
import {Box} from '@/components/ui/box';

interface ResponsiveViewProps extends ViewProps {
    children: React.ReactNode;
    className?: string;
}

export const ResponsiveView: React.FC<ResponsiveViewProps> = ({
                                                                  children,
                                                                  className = '',
                                                                  style,
                                                                  ...props
                                                              }) => {
    const tw = useResponsiveTailwind();

    // 解析 className 并应用响应式处理
    const parseClassName = (cls: string) => {
        return cls.split(' ').map(classNamePart => {
            // 处理 w-10, h-10 等固定值
            if (classNamePart === 'w-10') return tw.w(10);
            if (classNamePart === 'h-10') return tw.h(10);

            // 处理 w-[20px] 这样的自定义值
            const match = classNamePart.match(/(w|h|text|p|m|rounded)-\[(\d+)px\]/);
            if (match) {
                const [_, type, value] = match;
                const numericValue = parseInt(value, 10);
                return tw[type as 'w' | 'h'](numericValue);
            }

            return classNamePart;
        }).join(' ');
    };

    const processedClassName = parseClassName(className);

    return (
        <Box
            className={processedClassName}
            style={style}
            {...props}
        >
            {children}
        </Box>
    );
};