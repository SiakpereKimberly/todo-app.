import { useState } from 'react';
import { useTodoStore } from '../store/todoStore';
const TodoForm = () => {
  const [text, setText] = useState('');
  const addTodo = useTodoStore((state) => state.addTodo);
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (text.trim()) {
      addTodo(text.trim());
      setText('');
    }
  };
  return (
    <form
      onSubmit={handleSubmit}
      className='flex items-center gap-4 w-full p-4 bg-[#25273c] rounded-md '
    >
      <div className='h-5 w-5 shrink-0 rounded-full border border-[#777a92]'></div>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        className='bg-transparent flex-1 outline-none text-lg text-white placeholder:text-[#777a92]'
        type='text'
        placeholder='Add a new todo...'
      />
    </form>
  );
};

export default TodoForm;
