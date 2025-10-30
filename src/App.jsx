import style from './app.module.css';
import { useState, useEffect } from 'react';

export const App = () => {
	const [todos, setTodos] = useState([]);
	const [isLoading, setIsLoading] = useState(false);

useEffect(() => {
		setIsLoading(true);
		fetch('https://jsonplaceholder.typicode.com/todos')
			.then((loadedData) => loadedData.json())
			.then((loadedTodos) => {
				console.log(loadedTodos);
				setTodos(loadedTodos);
			})
			.finally(() => setIsLoading(false));
	}, []);

	return (
		<div className={style.app}>
			<h1 className={style.titltTodos}>Список дел</h1>
			{isLoading ? (
				<div className={style.loading}></div>
			) : (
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
									/>
									<span className={style.taskText}>{title}</span>
								</div>
							</div>
						);
					})}
				</div>
			)}
		</div>
	);
};
