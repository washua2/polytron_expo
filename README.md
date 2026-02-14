Polytron App (Expo)

### 项目简介
基于 Expo Router 的 React Native 应用，支持 Android、iOS 与 Web 运行与构建，已集成 `nativewind`、`gluestack-ui`、`expo-camera`、`expo-av` 等能力。

## 环境配置
- **Node.js**: 建议 >= 20.19.4（与 `eas.json` 中 CLI 兼容）
- **包管理器**: npm 或 pnpm（以下示例以 npm 为例）
- **Expo CLI / EAS CLI**: `npm i -g expo-cli eas-cli`（或使用 `npx` 临时执行）
- **Android 开发环境**: Android Studio + SDK，配置 ANDROID_HOME；设备或模拟器
- **iOS 开发环境（可选）**: Xcode（仅限 macOS）

依赖版本参考 `package.json`：
- Expo: `~54.x`
- React Native: `0.81.x`
- React: `19.1.0`

## 安装与初始化
1) 安装依赖
```bash
npm install
```

2) 可选：重置项目缓存/模板（将清理部分生成内容）
```bash
npm run reset-project
```

## 本地开发与调试
- 启动开发服务（选择平台运行）
```bash
npm start
```

- 直接在 Android 运行（需要已连接设备或已启动模拟器）
```bash
npm run android
```

- 直接在 iOS 运行（仅 macOS）
```bash
npm run ios
```

- Web 预览
```bash
npm run web
```

- 代码检查
```bash
npm run lint
```

## 打包与发布
本项目使用 EAS 构建。请先确保：
- 已安装并登录 `eas-cli`：`eas login`
- 项目已关联 EAS：`app.json` -> `extra.eas.projectId` 已存在

`eas.json` 预置了以下 profile：
- `development`: 开发版（Dev Client，internal 分发）
- `preview`: 预览版（internal 分发）
- `production`: 生产版（Android 设为 `apk` 输出，自动递增版本）

常用命令：
- Android 生产包（APK）：
```bash
eas build -p android --profile production
```

- Android 开发 / 预览：
```bash
eas build -p android --profile development
eas build -p android --profile preview
```

- iOS 构建（需要 Apple 相关证书与权限，macOS 环境）：
```bash
eas build -p ios --profile production
```

- 提交到应用商店（可选）：
```bash
eas submit -p android --profile production
eas submit -p ios --profile production
```

重要配置摘录（`app.json`）：
- iOS `bundleIdentifier`: `com.polytron.app`
- Android `package`: `com.polytron.app`
- Android `buildType`: `apk`（生产构建将输出 APK，便于直接安装）

## 目录结构说明（精简）
```
expo-app/
  api/                  // 接口请求封装
  apk/                  // APK 相关示例/文档
  app/                  // Expo Router 页面（按路由组织）
    auth/               // 认证相关页面（登录、注册、找回密码）
    camera/             // 摄像头/视频相关页面与功能
    device/             // 设备接入与管理
    message/            // 消息通知
    profile/            // 个人资料
    scene/              // 场景与成员管理
    sys/                // 系统设置
    tabs/               // 底部 Tab 结构
    _layout.tsx         // 根路由布局
    +html.tsx           // Web 入口 HTML 自定义
    +not-found.tsx      // 404 页面
  assets/               // 图标、图片、字体、矢量资源
  components/           // 复用组件（UI、通用组件、视频等）
  constants/            // 主题、颜色等常量
  context/              // 全局上下文
  hooks/                // 自定义 Hooks
  styles/               // 样式与主题封装
  test/                 // Web/VR/HLS 等测试页面与脚本
  utils/                // 工具方法（含视频工具）
  app.json              // Expo 应用配置（名称、图标、包名等）
  eas.json              // EAS 构建配置（profile 等）
  metro.config.js       // Metro 打包配置
  tailwind.config.js    // Tailwind / NativeWind 配置
  eslint.config.js      // ESLint 配置
  tsconfig.json         // TypeScript 配置
```

## 开发提示
- 如需调整应用名称、图标与包名，请修改 `app.json` 中对应字段。
- Android 若需多 ABI/更改签名或权限，请在 `app.json` 的 `android` 字段中调整。
- Web 构建产物配置见 `app.json` -> `web`，默认 `output: static`。

## 常见问题（FAQ）
- 启动卡在依赖安装或 iOS 构建失败？请升级 Node、Xcode/Android Studio，并执行 `npm ci` 重新安装依赖。
- Android 运行失败找不到设备？确保已开启模拟器或通过 `adb devices` 检查真机连接。
- EAS 构建权限/证书问题？使用 `eas credentials` 管理或改为 `internal` 分发先验证安装。

