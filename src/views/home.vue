<template>
  <div class="about">
    <h1 class="mx-[40px]">This is an about page</h1>
    <a-button type="primary">Primary Button</a-button>
    <p>{{ $t('hello') }}</p>
    <BaseEchart :options="chartOptions" style="width: 100%; height: 400px" />
  </div>
</template>

<script setup lang="ts">
import BaseEchart from '@/components/echart/BaseEchart.vue'
import type { EChartsOption } from 'echarts'

const chartOptions: EChartsOption = {
  title: {
    text: '按需加载 ECharts 示例',
  },
  tooltip: {},
  xAxis: {
    data: ['A', 'B', 'C', 'D', 'E'],
  },
  yAxis: {},
  series: [
    {
      type: 'bar',
      data: [10, 20, 30, 40, 50],
    },
  ],
}
</script>
<style lang="less" scoped></style>
