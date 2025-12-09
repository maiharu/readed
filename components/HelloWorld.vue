<script lang="ts" setup>
import { ref } from 'vue';

console.log(1111)

defineProps({
  msg: String,
});

const content = ref('');
const isLoading = ref(false);
const response = ref('');
const anaylse = async () => {
  isLoading.value = true

  const res = await fetch('https://api.openai.com/v1/responses', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: "gpt-5-nano",
      input: `请分析出以下合同内容用户需要承担的责任和违背时需要承担的风险： ${content.value}`,
      store: true
    })
  })

  const data = await res.json()

  console.log(data)

  response.value = data.output[1].content[0].text
}
</script>

<template>
  <h1>{{ msg }}</h1>

  <div class="card">
    <textarea v-model="content" placeholder="请输入分析内容" />
    <button type="button" @click="anaylse()" @disabled="!isLoading">Anaylse</button>
    <p>
      Edit
      <code>components/HelloWorld.vue</code> to test HMR
    </p>
    <p>分析结果：</p>
    <p>{{ response }}</p>
  </div>

  <p>
    Install
    <a href="https://github.com/vuejs/language-tools" target="_blank">Volar</a>
    in your IDE for a better DX
  </p>
  <p class="read-the-docs">Click on the WXT and Vue logos to learn more</p>
</template>

<style scoped>
.read-the-docs {
  color: #888;
}
</style>
