<template>
  <div class="flex-1 overflow-y-auto p-4">
    <div class="flex flex-col space-y-2">
      <!-- Messages go here -->
      <ChatBubble
        v-for="message in messages"
        :key="message.id"
        :its-mine="message.itsMine"
        :message="message.message"
        :image="message.image"
      />
      <!-- <ChatBubble
        :its-mine="false"
        :message="'Hola Mundo'"
        :image="'https://yesno.wtf/assets/yes/1-af11222d8d4af90bdab8fc447c8cfebf.gif'"
      /> -->
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { ChatMessage } from '@/interfaces/chat-message.interface';
import ChatBubble from './ChatBubble.vue';

interface Props {
  messages: ChatMessage[];
}

defineProps<Props>();
</script>
