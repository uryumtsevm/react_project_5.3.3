// import { useRef } from "react";
// import styles from "./Controls.module.css";
// import { Button } from "../Button/Button";

// export const Controls = ({
// 	setSearch,
// 	isSorted,
// 	setIsSorted,
// 	onAddTodo,
// 	isCreating,
// }) => {
// 	const debounce = (fn, delay) => {
// 		let timeoutId;
// 		return (...args) => {
// 			clearTimeout(timeoutId);
// 			timeoutId = setTimeout(() => fn(...args), delay);
// 		};
// 	};

// 	const debouncedSearch = useRef(
// 		debounce((value) => setSearch(value), 600),
// 	).current;

// 	return (
// 		<div className={styles.controls}>
// 			<input
// 				className={styles.search}
// 				type="text"
// 				placeholder="Поиск..."
// 				onChange={(e) => debouncedSearch(e.target.value)}
// 			/>

// 			<Button onClick={() => setIsSorted(!isSorted)}>
// 				{isSorted ? "Отключить сортировку" : "Сортировать A-Z"}
// 			</Button>

// 			<Button disabled={isCreating} onClick={onAddTodo}>
// 				Добавить задачу
// 			</Button>
// 		</div>
// 	);
// };
import styles from "./Controls.module.css";

export const Controls = ({
	onSearch,
	isSorted,
	setIsSorted,
	isCreating,
	onAdd,
}) => {
	return (
		<div className={styles.controls}>
			<input
				type="text"
				placeholder="Поиск..."
				onChange={(e) => onSearch(e.target.value)}
			/>

			<button onClick={() => setIsSorted((v) => !v)}>
				{isSorted ? "Отключить сортировку" : "Сортировать по алфавиту"}
			</button>

			<button disabled={isCreating} onClick={onAdd}>
				Добавить задачу
			</button>
		</div>
	);
};
