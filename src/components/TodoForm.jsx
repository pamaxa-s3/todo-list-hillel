import { useState } from 'react';
import '../styles/TodoForm.css'

function TodoForm({ onAddTodo }) {
	const [inputValue, setInputValue] = useState('');
	const [error, setError] = useState('');

	const handleSubmit = (e) => {
		e.preventDefault();
		if (!inputValue.trim()) {
			setInputValue('');
			return setError('Поле не може бути пустим');
		}
		onAddTodo(inputValue);
		setError(null);
		setInputValue('');
	};

	const handleChangeTask = (e) => {
		setInputValue(e.target.value);
	}

	return (
		<form className="todo-form" onSubmit={handleSubmit}>
			<input
				type="text"
				placeholder="Що потрібно зробити?"
				value={inputValue}
				onChange={handleChangeTask}
				className="todo-input"
			/>
			<button
				type="submit"
				className="add-button"
			>
				Додати
			</button>
			{error && <p className="error-message">{error}</p>}
		</form>
	);
}

export default TodoForm;