import { useTodoStore } from '../store/todoStore';
import type { TodoFilter } from '../types/interface';

const TodoFilters = () => {
  const filter = useTodoStore((state) => state.filter);
  const setFilter = useTodoStore((state) => state.setFilter);

  const filters: TodoFilter[] = ['all', 'active', 'completed'];

  return (
    <div className='flex justify-center gap-4 p-4 text-[#777a92]'>
      {filters.map((item) => (
        <button
          key={item}
          onClick={() => setFilter(item)}
          className={`capitalize font-bold ${
            filter === item ? 'text-[#3a7bfd]' : 'hover:text-white'
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
};

export default TodoFilters;
