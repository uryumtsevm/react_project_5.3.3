import { useEffect, useState, useRef } from "react";
import styles from "./App.module.css";

import { getTodos, addTodo, updateTodo, deleteTodo } from "./api/api";
import { Controls } from "./components/Controls/Controls";
import { TodoItem } from "./components/TodoItem/TodoItem";

export const App = () => {
	const [todos, setTodos] = useState([]);
	const [refreshTodos, setRefreshTodos] = useState(false);

	const [isCreating, setIsCreating] = useState(false);
	const [isUpdating, setIsUpdating] = useState(false);
	const [isDeleting, setIsDeleting] = useState(false);

	const [search, setSearch] = useState("");
	const [isSorted, setIsSorted] = useState(false);

	const debounce = (fn, delay) => {
		let timeoutId;
		return (...args) => {
			clearTimeout(timeoutId);
			timeoutId = setTimeout(() => fn(...args), delay);
		};
	};

	const debouncedSearch = useRef(
		debounce((value) => setSearch(value), 1000),
	).current;

	useEffect(() => {
		getTodos().then((loaded) => setTodos(loaded));
	}, [refreshTodos]);

	const requestAddTodo = () => {
		setIsCreating(true);
		addTodo()
			.then(() => setRefreshTodos((v) => !v))
			.finally(() => setIsCreating(false));
	};

	const requestUpdateTodo = (id, oldTitle) => {
		const newTitle = prompt("Введите новый текст задачи:", oldTitle);
		if (!newTitle) return;

		setIsUpdating(true);
		updateTodo(id, { title: newTitle })
			.then(() => setRefreshTodos((v) => !v))
			.finally(() => setIsUpdating(false));
	};

	const requestDeleteTodo = (id) => {
		setIsDeleting(true);
		deleteTodo(id)
			.then(() => setRefreshTodos((v) => !v))
			.finally(() => setIsDeleting(false));
	};

	const toggleCompleted = (id, completed) => {
		updateTodo(id, { completed: !completed }).then(() =>
			setRefreshTodos((v) => !v),
		);
	};

	let visibleTodos = todos.filter((todo) =>
		todo.title.toLowerCase().includes(search.toLowerCase()),
	);

	if (isSorted) {
		visibleTodos = [...visibleTodos].sort((a, b) =>
			a.title.localeCompare(b.title, "ru"),
		);
	}

	return (
		<div className={styles.app}>
			<h1 className={styles.title}>Список дел</h1>

			<Controls
				onSearch={(v) => debouncedSearch(v)}
				isSorted={isSorted}
				setIsSorted={setIsSorted}
				isCreating={isCreating}
				onAdd={requestAddTodo}
			/>

			<div className={styles.todoList}>
				{visibleTodos.map((todo) => (
					<TodoItem
						key={todo.id}
						todo={todo}
						onToggle={toggleCompleted}
						onUpdate={requestUpdateTodo}
						onDelete={requestDeleteTodo}
						isUpdating={isUpdating}
						isDeleting={isDeleting}
					/>
				))}
			</div>
		</div>
	);
};
