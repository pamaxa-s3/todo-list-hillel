import '../styles/TodoStats.css'

const TodoStats = ({ todos, activeTodosCount }) => {

	if (todos.length > 0) {
		return (
			<div className='active-todos-block'>
				<div className="">Всього завдань: {todos.length}</div>
				<div className="">Завдань залишилось виконати: {activeTodosCount}</div>
				<div className="">Відсоток виконання: {100 - (activeTodosCount * 100 / todos.length).toFixed()}%</div>
			</div>
		)
	}
}

export default TodoStats;