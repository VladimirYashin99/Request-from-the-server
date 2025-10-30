import style from './app.module.css';
import { useState } from 'react';
import {
	useRequestDeleteTask,
	useRequestGetTodos,
	useRequestNewTask,
	useRequestToggleCheckbox,
	useRequestUpdateTask,
	useSortTodosText
} from './hooks';

export const App = () => {
	const [todos, setTodos] = useState([]);
	const [refreshTodosFlag, setRefreshTodosFlag] = useState(false);
	const [originalTodos, setOriginalTodos] = useState([]);
	const [searchText, setSearchText] = useState('');
	const refreshTodos = () => setRefreshTodosFlag(!refreshTodosFlag);

	const { isLoading } = useRequestGetTodos(refreshTodosFlag, setOriginalTodos, setTodos);
	const { requestDeleteTask } = useRequestDeleteTask(refreshTodos)
	const { newTaskCreating, setNewTaskCreating, requestNewTask } = useRequestNewTask(refreshTodos)
	const { requestToggleCheckbox } = useRequestToggleCheckbox(refreshTodos)
	const { requestUpdateTask, editId, setEditId, editText, setEditText} = useRequestUpdateTask(refreshTodos)
	const { sortTodosText, isSortedTodosFlag } = useSortTodosText(setTodos, originalTodos)


	const filterTodos =
		searchText.trim() === ''
			? []
			: todos.filter((todo) =>
					todo.title.toUpperCase().includes(searchText.toUpperCase()),
				);


	const onClickUpdateTask = (id, updateText) => {
		(setEditId(id), setEditText(updateText));
	};


	return (
		<div className={style.app}>
			<h1 className={style.titltTodos}>Список дел</h1>
			{isLoading ? (
				<div className={style.loading}></div>
			) : (
				<div className={style.taskForm}>
					<input
						className={style.inputNewTask}
						type="text"
						value={newTaskCreating}
						placeholder="Введите новую задачу"
						onChange={(event) => setNewTaskCreating(event.target.value)}
					/>
					<button className={style.formButton} onClick={requestNewTask}>
						{' '}
						Создать новую задачу
					</button>
				</div>
			)}
			<div className={style.taskForm}>
				<button
					type="button"
					className={style.formButton}
					onClick={() => sortTodosText(todos)}
				>
					{isSortedTodosFlag
						? 'Вернуть исходный порядок'
						: 'Сортировка по алфавиту'}
				</button>
				<input
					className={style.inputNewTask}
					type="text"
					value={searchText}
					placeholder="Поиск дела по заданной фразе"
					onChange={(event) => {
						setSearchText(event.target.value);
					}}
				/>
			</div>
			{filterTodos.map((todo) => (
				<div className={style.searchResults} key={todo.id}>
					{todo.title}
				</div>
			))}

			<div className={style.todosList}>
				{todos.map(({ id, title, completed }) => {
					return (
						<div
							key={id}
							className={`${style.containerTodosTasks} ${completed ? style.itemCompleted : ''}`}
						>
							<div className={style.containerCheckboxAndText}>
								<input
									className={style.itemCheckbox}
									type="checkbox"
									checked={completed}
									onChange={() => {
										requestToggleCheckbox(id, !completed);
									}}
								/>
								{editId === id ? (
									<input
										className={style.inputUpdateTask}
										type="text"
										value={editText}
										autoFocus
										onChange={(event) => {
											setEditText(event.target.value);
										}}
										onBlur={() => {
											requestUpdateTask(id);
										}}
										onKeyDown={(event) => {
											if (event.key === 'Enter') {
												return requestUpdateTask(id);
											}
										}}
									/>
								) : (
									<span className={style.taskText}>{title}</span>
								)}
							</div>
							<button
								className={style.formButton}
								onClick={() => onClickUpdateTask(id, title)}
							>
								Изменить текст
							</button>
							<button
								className={`${style.formButton} ${style.deleteButton}`}
								onClick={() => requestDeleteTask(id, title)}
							>
								Удалить задачу
							</button>
						</div>
					);
				})}
			</div>
		</div>
	);
};
