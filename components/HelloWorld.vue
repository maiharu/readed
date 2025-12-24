<script lang="ts" setup>
defineProps({
  msg: String,
});

const selectLink = async () => {
  try {
    const response = await browser.runtime.sendMessage({
      action: 'START_SELECTION_MODE'
    });
    
    // 假设内容脚本返回了结果（可选）
    // statusMessage.value = response.result || '分析已完成！';

  } catch (error) {
    console.error('Popup 消息发送失败:', error);
  }
};
</script>

<template>
  <button @click="selectLink()">选择链接</button>
</template>

<style scoped>
.read-the-docs {
  color: #888;
}
</style>
