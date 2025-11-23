import '../styles/TodoItem.css';

const TodoItem = ({ todo, onToggle, onDelete }) => {

	return (
		<div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
			<input
				type="checkbox"
				className="todo-checkbox"
				checked={todo.completed}
				onChange={() => onToggle(todo.id)}
			/>
			<span className="todo-text">{todo.text}</span>
			<button
				className="delete-button"
				onClick={() => onDelete(todo.id)}
			>
				✕
			</button>
		</div >
	)
}

export default TodoItem;