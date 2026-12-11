import { Sun, Moon } from 'lucide-react';
import { useTodoStore } from '../store/todoStore';
const Header = () => {
  const theme = useTodoStore((state) => state.theme);
  const toggleTheme = useTodoStore((state) => state.toggleTheme);
  return (
    <header className='flex items-center justify-between w-full '>
      <h1 className='text-3xl font-bold text-white tracking-[0.3rem]'>TODO</h1>
      <button onClick={toggleTheme} className='text-white cursor-pointer'>
        {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
      </button>
    </header>
  );
};

export default Header;
