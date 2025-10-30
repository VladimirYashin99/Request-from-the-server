
export const useRequestDeleteTask = (refreshTodos) => {
	const requestDeleteTask = (id) => {
		fetch(`http://localhost:3004/todos/${id}`, {
			method: 'DELETE',
		})
			.then((response) => response.json())
			.then(() => {
				refreshTodos();
			});
	};
	return { requestDeleteTask }
};
