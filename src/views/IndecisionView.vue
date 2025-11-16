<template>
  <div class="bg-zinc-700 h-screen flex flex-col max-w-lg mx-auto">
    <div class="bg-blue-500 p-4 text-white flex justify-between items-center">
      <span>Mi Pana</span>
    </div>

    <ChatMessages :messages="messages" />

    <MessageBox />
  </div>
</template>

<script lang="ts" setup>
import ChatMessages from '@/components/chat/ChatMessages.vue';
import MessageBox from '@/components/chat/MessageBox.vue';
import type { ChatMessage } from '@/interfaces/chat-message.interface';
import { ref } from 'vue';

const messages = ref<ChatMessage[]>([
  {
    id: new Date().getTime(),
    message: 'Hola mundo!!',
    itsMine: true,
  },
  {
    id: new Date().getTime() + 1,
    message: 'Quieres ir por un cafe?',
    itsMine: true,
  },
  {
    id: new Date().getTime() + 2,
    message: 'Si!!',
    itsMine: false,
    image: 'https://yesno.wtf/assets/yes/1-af11222d8d4af90bdab8fc447c8cfebf.gif',
  },
]);
</script>
