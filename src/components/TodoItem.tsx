import { X, Check } from 'lucide-react';
import type { Todo } from '../types/interface';
import { useTodoStore } from '../store/todoStore';

const TodoItem = ({ todo }: { todo: Todo }) => {
  const toggleTodo = useTodoStore((state) => state.toggleTodo);
  const deleteTodo = useTodoStore((state) => state.deleteTodo);

  return (
    <div className='flex items-center gap-4 p-4 border-b border-[#393a4c] bg-[#25273c]'>
      {/* Checkbox */}
      <button
        onClick={() => toggleTodo(todo.id)}
        className={`h-5 w-5 shrink-0 rounded-full border flex items-center justify-center ${
          todo.completed
            ? 'border-transparent bg-gradient-to-br from-[#57ddff] to-[#c058f3]'
            : 'border-[#777a92]'
        }`}
        aria-label={todo.completed ? 'Mark as active' : 'Mark as completed'}
      >
        {todo.completed && <Check size={13} color='white' />}
      </button>

      {/* Todo text */}
      <p
        className={`flex-1 text-lg ${
          todo.completed ? 'line-through text-[#777a92]' : 'text-[#cacde8]'
        }`}
      >
        {todo.text}
      </p>

      {/* Delete button */}
      <button
        onClick={() => deleteTodo(todo.id)}
        className='text-[#777a92] hover:text-white'
        aria-label='Delete todo'
      >
        <X size={18} />
      </button>
    </div>
  );
};

export default TodoItem;
