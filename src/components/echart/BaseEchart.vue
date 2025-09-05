<template>
  <div ref="chartRef" :style="style"></div>
</template>

<script lang="ts" setup>
import {
  echarts,
  useEcharts,
  type EChartsInstance,
} from '@/utils/echarts-helper'
import { ref, onMounted, onBeforeUnmount, watch, nextTick } from 'vue'

const props = defineProps<{
  options: echarts.EChartsOption
  style?: string | Record<string, string>
}>()

const chartRef = ref<HTMLDivElement | null>(null)
let chartInstance: EChartsInstance | null = null

onMounted(async () => {
  await nextTick()
  if (chartRef.value) {
    chartInstance = useEcharts(chartRef.value)
    chartInstance.setOption(props.options)
  }
})

watch(
  () => props.options,
  (newOpt) => {
    chartInstance?.setOption(newOpt)
  },
  { deep: true }
)

onBeforeUnmount(() => {
  chartInstance?.dispose()
})
</script>