import { RootState } from "@/store";
import React from "react";
import { useSelector } from "react-redux";
import ToDoListItem from "./ToDoListItem";

const CompletedToDos = () => {
  const completeTodos = useSelector(
    (state: RootState) => state.todo.items
  ).filter((t) => t.completed);

  console.log("complete: ", completeTodos);

  return (
    <div>
      {completeTodos.map((item, i) => {
        return (
          <React.Fragment key={i}>
            <ToDoListItem
              id={item.id}
              toDoText={item.title}
              isInComplete={true}
            />
          </React.Fragment>
        );
      })}
    </div>
  );
};

export default CompletedToDos;
