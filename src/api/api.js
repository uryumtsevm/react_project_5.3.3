import { database } from "../firebase";
import { ref, push, update, remove, get } from "firebase/database";

export const getTodos = () => {
	const todosRef = ref(database, "todos/");

	return get(todosRef).then((snapshot) => {
		if (!snapshot.exists()) return [];

		const data = snapshot.val();

		return Object.entries(data).map(([id, todo]) => ({
			id,
			...todo,
		}));
	});
};

export const addTodo = () => {
	const todosRef = ref(database, "todos/");
	return push(todosRef, {
		title: "Новая задача",
		completed: false,
	});
};

export const updateTodo = (id, data) => {
	const todoRef = ref(database, `todos/${id}`);
	return update(todoRef, data);
};

export const deleteTodo = (id) => {
	const todoRef = ref(database, `todos/${id}`);
	return remove(todoRef);
};
