import { useState } from 'react';
export const useSortTodosText = (setTodos, originalTodos) => {
	const [isSortedTodosFlag, setIsSortedTodosFlag] = useState(false);

	const sortTodosText = () => {
		const todosArray = Object.entries(originalTodos || {}).map(([id, todo]) => ({
			id,
			...todo,
		}));

		if (!isSortedTodosFlag) {
			const sorted = [...todosArray].sort((a, b) => {
				const titleA = a.title?.toUpperCase() || '';
				const titleB = b.title?.toUpperCase() || '';
				if (titleA < titleB) return -1;
				if (titleA > titleB) return 1;
				return 0;
			});
			const sortedObj = Object.fromEntries(
				sorted.map((todo) => [
					todo.id,
					{ title: todo.title, completed: todo.completed },
				]),
			);
			setTodos(sortedObj);
		} else {
			setTodos(originalTodos);
		}
		setIsSortedTodosFlag(!isSortedTodosFlag);
	};
	return { sortTodosText, isSortedTodosFlag, setIsSortedTodosFlag };
};
