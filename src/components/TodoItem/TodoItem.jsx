import styles from "./TodoItem.module.css";

export const TodoItem = ({
	todo,
	onToggle,
	onUpdate,
	onDelete,
	isUpdating,
	isDeleting,
}) => {
	return (
		<div className={styles.todo}>
			<input
				type="checkbox"
				checked={todo.completed}
				onChange={() => onToggle(todo.id, todo.completed)}
			/>

			<span className={todo.completed ? styles.completed : ""}>
				{todo.title}
			</span>

			<div className={styles.actions}>
				<button
					disabled={isUpdating}
					onClick={() => onUpdate(todo.id, todo.title)}
				>
					Обновить
				</button>

				<button disabled={isDeleting} onClick={() => onDelete(todo.id)}>
					Удалить
				</button>
			</div>
		</div>
	);
};
