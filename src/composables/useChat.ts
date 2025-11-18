import type { ChatMessage } from '@/interfaces/chat-message.interface';
import { ref } from 'vue';

export const useChat = () => {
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

  const onMessage = (text: string) => {
    messages.value.push({
      id: new Date().getTime(),
      itsMine: true,
      message: text,
    });
  };
  return {
    // Properties
    messages,

    // Methods
    onMessage,
  };
};
