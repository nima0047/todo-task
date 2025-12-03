import React from "react";
import ToDoListItem from "./ToDoListItem";
import { RootState } from "@/store";
import { useSelector } from "react-redux";

const ToDoList = () => {
  const incompleteTodos = useSelector(
    (state: RootState) => state.todo.items
  ).filter((t) => !t.completed);

  console.log("incomplete: ", incompleteTodos);

  return (
    <div>
      {incompleteTodos.map((item, i) => {
        return (
          <React.Fragment key={i}>
            <ToDoListItem
              id={item.id}
              toDoText={item.title}
              isInComplete={false}
            />
          </React.Fragment>
        );
      })}
    </div>
  );
};

export default ToDoList;
