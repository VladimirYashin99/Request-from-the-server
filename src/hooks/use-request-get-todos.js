import { useEffect, useState } from 'react';
export const useRequestGetTodos = (refreshTodosFlag, setOriginalTodos, setTodos) => {
	const [isLoading, setIsLoading] = useState(false);
	useEffect(() => {
		setIsLoading(true);
		fetch('http://localhost:3004/todos')
			.then((loadedData) => loadedData.json())
			.then((loadedTodos) => {
				console.log(loadedTodos);
				setTodos(loadedTodos);
				setOriginalTodos(loadedTodos);
			})
			.finally(() => setIsLoading(false));
	}, [refreshTodosFlag]);
	return  {
		isLoading
	}
};
