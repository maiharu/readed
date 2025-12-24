<script setup>
import { ref, onMounted } from 'vue';
import MarkdownIt from 'markdown-it';
const md = new MarkdownIt();
const response = ref('');
const result = computed(() => md.render(response.value));
const isLoading = ref(false);

onMounted(() => {
  browser.runtime.onMessage.addListener((message) => {
    switch (message.action) {
      case 'PUSH_ANALYSIS_START':
        response.value = '';
        isLoading.value = true;
        break;

      case 'PUSH_ANALYSIS_RESULT':
        response.value += message.data;
        break;

      case 'PUSH_ANALYSIS_END':
        isLoading.value = false;
        break;
    }
  });
});
</script>

<template>
  <div class="side-panel-container">
    <div class="ai-content" :class="{ 'is-typing': isLoading }">
      <div v-html="result"></div>
    </div>
  </div>
</template>

<style scoped>
.side-panel-container { padding: 16px; font-family: sans-serif; }
.result-box { background: #f4f4f4; padding: 10px; border-radius: 8px; white-space: pre-wrap; }
.ai-content.is-typing :deep(p:last-child)::after {
  content: "▊"; 
  margin-left: 4px;
  animation: blink 1s steps(2) infinite;
  color: #10b981; 
}

@keyframes blink {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
</style>