import { useTodoStore } from '../store/todoStore';

const TodoFooter = () => {
  const todos = useTodoStore((state) => state.todos);
  const activeTodos = todos.filter((todo) => !todo.completed);
  const clearCompleted = useTodoStore((state) => state.clearCompleted);

  return (
    <div className='flex justify-between items-center p-4 text-[#777a92]'>
      <span>{activeTodos.length} items left</span>
      <button onClick={clearCompleted} className='text-sm hover:text-white '>
        Clear completed
      </button>
    </div>
  );
};

export default TodoFooter;
