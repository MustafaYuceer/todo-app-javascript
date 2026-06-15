import React, { useState, useEffect } from 'react';
import TodoItem from '../Components/TodoItem';

const Home = () => {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      return JSON.parse(savedTodos);
    } else {
      return [];
    }
  });
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (e) => {
    e.preventDefault();
    if (inputValue.trim() === '') return;
    
    const newTodo = {
      id: Date.now().toString(),
      text: inputValue,
      completed: false
    };
    
    setTodos([...todos, newTodo]);
    setInputValue('');
  };

  const toggleComplete = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const editTodo = (id, newText) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, text: newText } : todo
    ));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="bg-blue-600 px-6 py-8 text-white">
          <h1 className="text-3xl font-bold text-center">Görev Yöneticisi</h1>
          <p className="text-center mt-2 text-blue-100">Modern JS ve LocalStorage ile CRUD İşlemleri</p>
        </div>
        
        <div className="p-6 sm:p-8">
          <form onSubmit={addTodo} className="flex mb-8">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Yeni bir görev ekle..."
              className="flex-1 px-4 py-3 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
            />
            <button 
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-r-lg font-semibold transition-colors"
            >
              Ekle
            </button>
          </form>

          <div className="space-y-1">
            {todos.length === 0 ? (
              <p className="text-center text-gray-500 py-6">Henüz bir görev eklenmemiş. Hemen yeni bir tane ekleyin!</p>
            ) : (
              todos.map(todo => (
                <TodoItem 
                  key={todo.id} 
                  todo={todo} 
                  toggleComplete={toggleComplete}
                  deleteTodo={deleteTodo}
                  editTodo={editTodo}
                />
              ))
            )}
          </div>
          
          {todos.length > 0 && (
            <div className="mt-6 flex justify-between items-center text-sm text-gray-500 border-t pt-4">
              <span>Toplam Görev: {todos.length}</span>
              <span>Tamamlanan: {todos.filter(t => t.completed).length}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
