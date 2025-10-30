import { ref, update } from 'firebase/database';
import { db } from '../firebase';
export const useRequestToggleCheckbox = () => {
	const requestToggleCheckbox = (id, newStatus) => {
		const ToggleCheckboxDbRef = ref(db, `todos/${id}`);

		update(ToggleCheckboxDbRef, {
			completed: newStatus,
		});
	};
	return { requestToggleCheckbox };
};
