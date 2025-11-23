import { useState } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import TodoFilters from './components/TodoFilters';
import TodoStats from './components/TodoStats';
import './styles/App.css';
import { generateId } from './helpers';

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all'); // 'all' | 'active' | 'completed'

  const hasCompleted = todos.some(todo => todo.completed);

  // Звук при виконанні завдання
  const sound = new Audio("/sounds/done.mp3");


  // Додавання нового завдання
  const addTodo = (text) => {
    const taskId = generateId();
    const newTask = {
      id: taskId,
      text: text,
      completed: false,
      createdAt: new Date().toISOString()
    }
    setTodos(prevTodos => [...prevTodos, newTask]);
    setFilter('all')
  };

  // Перемикання статусу завдання
  const toggleTodo = (id) => {
    setTodos(prev => prev.map(todo => {
      if (todo.id === id) {
        if (!todo.completed) sound.play();
        return { ...todo, completed: !todo.completed };
      }
      return todo;
    }));
  };

  // Видалення завдання
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  };

  // Очищення виконаних завдань
  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed && todo));
    setFilter('all');
  };

  // Фільтрація завдань
  const getFilteredTodos = () => {
    if (filter === 'active') {
      return todos.filter(todo => !todo.completed);
    }
    if (filter === 'completed') {
      return todos.filter(todo => todo.completed);
    }
    return todos; // 'all'
  };

  const activeTodosCount = todos.filter(todo => !todo.completed).length;

  const filteredTodos = getFilteredTodos();

  return (
    <div className="app">
      <div className="container">
        <h1>📝 My Todo List</h1>

        <TodoForm onAddTodo={addTodo} />

        <TodoFilters filter={filter} setFilter={setFilter} />


        <TodoStats todos={todos} activeTodosCount={activeTodosCount} />

        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
        />

        {/* Кнопка очищення виконаних */}
        {
          hasCompleted &&
          <button type="button" className="btn btn-clear" onClick={clearCompleted}>Очистити виконані</button>
        }
      </div>
    </div>
  );
}

export default App;