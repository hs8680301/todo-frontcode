import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface Todo {
    _id: string;
    text: string;
    completed: boolean;
}

interface TodoAppProps {
    token: string;
}

const TodoApp: React.FC<TodoAppProps> = ({ token }) => {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [newTodo, setNewTodo] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchTodos = async () => {
            setLoading(true);
            setError(null);
            try {
                const res = await axios.get('http://localhost:5000/api/todos', {
                    headers: { Authorization: `Bearer ${token}` },
                });
                setTodos(res.data);
            } catch (err) {
                console.error('Failed to fetch todos:', err);
                setError('Failed to fetch todos. Please try again.');
            } finally {
                setLoading(false);
            }
        };

        if (token) {
            fetchTodos();
        }
    }, [token]);

    const addTodo = async () => {
        if (!newTodo.trim()) return;

        try {
            const res = await axios.post(
                'http://localhost:5000/api/todos',
                { text: newTodo },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setTodos([...todos, res.data]);
            setNewTodo('');
        } catch (err) {
            alert('Failed to add todo');
        }
    };

    const toggleComplete = async (id: string, completed: boolean) => {
        try {
            const res = await axios.put(
                `http://localhost:5000/api/todos/${id}`,
                { completed: !completed },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setTodos(todos.map(todo => (todo._id === id ? res.data : todo)));
        } catch (err) {
            alert('Failed to update todo');
        }
    };

    const deleteTodo = async (id: string) => {
        try {
            await axios.delete(`http://localhost:5000/api/todos/${id}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setTodos(todos.filter(todo => todo._id !== id));
        } catch (err) {
            alert('Failed to delete todo');
        }
    };

    return (
        <div style={{ width: '100%' }}>
            <h2 style={{ marginBottom: '20px', color: '#333' }}>Your To-Do List</h2>
            {loading && <p>Loading todos...</p>}
            {error && <p style={{ color: 'red' }}>{error}</p>}
            
            <div style={{ display: 'flex', marginBottom: '20px' }}>
                <input
                    type="text"
                    placeholder="Add new todo"
                    value={newTodo}
                    onChange={e => setNewTodo(e.target.value)}
                    style={{
                        flex: 1,
                        padding: '10px',
                        border: '1px solid #ccc',
                        borderRadius: '5px',
                        marginRight: '10px'
                    }}
                />
                <button onClick={addTodo} style={{
                    padding: '10px 15px',
                    backgroundColor: '#28a745',
                    color: 'white',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer',
                    fontWeight: 'bold'
                }}>
                    Add
                </button>
            </div>
            <ul style={{ listStyle: 'none', padding: 0 }}>
                {todos.map(todo => (
                    <li key={todo._id} style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '10px',
                        marginBottom: '10px',
                        backgroundColor: '#f9f9f9',
                        borderRadius: '5px',
                        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
                            <input
                                type="checkbox"
                                checked={todo.completed}
                                onChange={() => toggleComplete(todo._id, todo.completed)}
                                style={{
                                    marginRight: '10px',
                                    transform: 'scale(1.2)',
                                    cursor: 'pointer'
                                }}
                            />
                            <span
                                style={{
                                    textDecoration: todo.completed ? 'line-through' : 'none',
                                    color: todo.completed ? '#888' : '#333',
                                    wordBreak: 'break-word',
                                    fontSize: '16px'
                                }}
                            >
                                {todo.text}
                            </span>
                        </div>
                        <button
                            onClick={() => deleteTodo(todo._id)}
                            style={{
                                padding: '5px 10px',
                                backgroundColor: '#dc3545',
                                color: 'white',
                                border: 'none',
                                borderRadius: '5px',
                                cursor: 'pointer'
                            }}
                        >
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default TodoApp;