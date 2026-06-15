import React, { useState } from 'react';

const TodoItem = ({ todo, toggleComplete, deleteTodo, editTodo }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleEdit = () => {
    if (isEditing && editText.trim() !== '') {
      editTodo(todo.id, editText);
    }
    setIsEditing(!isEditing);
  };

  return (
    <div className="flex items-center justify-between p-4 bg-white mb-2 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-center flex-1">
        <input 
          type="checkbox" 
          checked={todo.completed} 
          onChange={() => toggleComplete(todo.id)}
          className="w-5 h-5 text-blue-600 rounded border-gray-300 focus:ring-blue-500 mr-4 cursor-pointer"
        />
        {isEditing ? (
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="flex-1 px-2 py-1 border border-blue-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            autoFocus
          />
        ) : (
          <span className={`flex-1 text-lg ${todo.completed ? 'line-through text-gray-400' : 'text-gray-800'}`}>
            {todo.text}
          </span>
        )}
      </div>
      <div className="flex space-x-2 ml-4">
        <button 
          onClick={handleEdit}
          className={`px-3 py-1 rounded text-sm font-medium transition-colors ${isEditing ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'bg-blue-100 text-blue-700 hover:bg-blue-200'}`}
        >
          {isEditing ? 'Kaydet' : 'Düzenle'}
        </button>
        <button 
          onClick={() => deleteTodo(todo.id)}
          className="px-3 py-1 bg-red-100 text-red-700 rounded text-sm font-medium hover:bg-red-200 transition-colors"
        >
          Sil
        </button>
      </div>
    </div>
  );
};

export default TodoItem;
