import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import Components from 'unplugin-vue-components/vite'
import AutoImport from 'unplugin-auto-import/vite'
import { AntDesignVueResolver } from 'unplugin-vue-components/resolvers'
// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
    // 自动导入 API（比如 ref, reactive, computed）
    AutoImport({
      imports: ['vue', 'vue-router', 'pinia'], // 自动导入vue、路由、pinia的API
      resolvers: [AntDesignVueResolver()], // 自动导入 antd 相关函数
      dts: 'src/auto-imports.d.ts', // 生成的类型声明文件
    }),
    // 自动导入组件（比如 <a-button>）
    Components({
      resolvers: [
        AntDesignVueResolver({
          importStyle: 'less',
        }),
      ], // 按需加载 antd 组件
      dts: 'src/components.d.ts',
    }),
  ],
  css: {
    preprocessorOptions: {
      less: {
        // 这里写全局 less 变量或 mixin 的路径，例如：
        additionalData: `@import "./src/assets/styles/reset.less";`,
      },
    },
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
