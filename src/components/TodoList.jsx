import TodoItem from './TodoItem';
import '../styles/TodoList.css'

const TodoList = ({ todos, onToggle, onDelete }) => {

	return (
		<>
			{
				todos.length > 0 ?
					todos.map(todo => (
						<TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} />
					)) :
					<p>у Вас не має задач</p>}
		</>
	)
}

export default TodoList;