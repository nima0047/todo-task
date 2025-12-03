import React from "react";
import { PencilIcon, TickIcon } from "./icons";
import TrashIcon from "./icons/TrashIcon";
import { useDispatch } from "react-redux";
import { editTodo, removeTodo, toggleTodo } from "@/store/todoSlice";

interface ToDoListItemProp {
  id: string;
  toDoText: string;
  isInComplete: boolean;
}

const ToDoListItem: React.FC<ToDoListItemProp> = ({
  id,
  toDoText,
  isInComplete,
}) => {
  const dispatch = useDispatch();

  // Handlers
  const toggleToDoState = () => {
    dispatch(toggleTodo(id));
  };

  const removeToDo = () => {
    dispatch(removeTodo(id));
  };

  const editToDo = () => {
    const newTitle = prompt("enter neww to do text", toDoText);

    if (newTitle && newTitle.trim() !== "") {
      dispatch(editTodo({ id, title: newTitle }));
    }
  };

  return (
    <>
      <div className="flex flex-row items-center gap-4 px-4">
        <button
          className="bg-blue-400 rounded-full h-10 w-10 flex items-center justify-center cursor-pointer"
          onClick={toggleToDoState}
        >
          <TickIcon size={24} color="white" />
        </button>

        <p className="flex-1">{toDoText}</p>

        <div className="flex flex-row items-center gap-4">
          {isInComplete || (
            <button className="cursor-pointer" onClick={editToDo}>
              <PencilIcon size={18} color="green" />
            </button>
          )}

          <button className="cursor-pointer" onClick={removeToDo}>
            <TrashIcon size={18} color="red" />
          </button>
        </div>
      </div>

      <hr className="border-t border-gray-300 my-4" />
    </>
  );
};

export default ToDoListItem;
