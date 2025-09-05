<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import zhCN from 'ant-design-vue/es/locale/zh_CN'
import enUS from 'ant-design-vue/es/locale/en_US'
import { useI18n } from 'vue-i18n'

const { locale } = useI18n()

// 根据当前语言动态切换 Ant Design 的 locale
const antdLocale = computed(() => {
  return locale.value === 'zh' ? zhCN : enUS
})
</script>

<template>
  <header>
    <div class="wrapper">
      <nav>
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/about">About</RouterLink>
      </nav>
    </div>
  </header>

  <a-config-provider :locale="antdLocale">
    <RouterView />
  </a-config-provider>
</template>
