import Header from './components/Header';
import TodoForm from './components/TodoForm';
import darkDesktop from './assets/bg-desktop-dark.jpg';
import darkMobile from './assets/bg-mobile-dark.jpg';
import lightDesktop from './assets/bg-desktop-light.jpg';
import lightMobile from './assets/bg-mobile-light.jpg';
import TodoList from './components/TodoList';
import { useTodoStore } from './store/todoStore';

function App() {
  const theme = useTodoStore((state) => state.theme);
  return (
    <main className='min-h-screen bg-[#161722]'>
      {/* Background section */}
      <section className='relative h-[200px] md:h-[300px]'>
        {/* Mobile background */}
        <div
          className='absolute inset-0 bg-cover bg-center bg-no-repeat md:hidden'
          style={{
            backgroundImage: `url(${theme === 'light' ? lightMobile : darkMobile})`,
          }}
        />

        {/* Desktop background */}
        <div
          className='absolute inset-0 hidden bg-cover bg-center bg-no-repeat md:block'
          style={{
            backgroundImage: `url(${theme === 'light' ? lightDesktop : darkDesktop})`,
          }}
        />

        {/* Header */}
        <div className='relative z-10 mx-auto w-full max-w-[540px] px-4 pt-12 md:pt-16'>
          <Header />
          <div className='mt-10'>
            <TodoForm />
          </div>
        </div>
      </section>

      <div>
        <div className='mx-auto w-full max-w-[540px] px-4'>
          <TodoList />
        </div>
      </div>
    </main>
  );
}

export default App;
