import { useTodoStore } from '../store/todoStore';
import TodoFilters from './TodoFilters';
import TodoItem from './TodoItem';
import TodoFooter from './TodoFooter';

const TodoList = () => {
  const todos = useTodoStore((state) => state.todos);
  const filter = useTodoStore((state) => state.filter);
  const filteredTodos = todos.filter((todo) => {
    if (filter === 'all') return true;
    if (filter === 'completed') return todo.completed;
    return !todo.completed;
  });

  return (
    <div>
      {filteredTodos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
      <TodoFooter />
      <TodoFilters />
    </div>
  );
};

export default TodoList;
