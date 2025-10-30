export const useRequestToggleCheckbox = (refreshTodos) => {
		const requestToggleCheckbox = (id, newStatus) => {
		fetch(`http://localhost:3004/todos/${id}`, {
			method: 'PATCH',
			headers: { 'Content-Type': 'application/json;charset=utf-8' },
			body: JSON.stringify({
				completed: newStatus,
			}),
		})
			.then((response) => response.json())
			.then(() => {
				refreshTodos();
			});
	};
	return { requestToggleCheckbox }
}
