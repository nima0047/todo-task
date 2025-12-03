import { useState } from "react";
import { addTodo } from "@/store/todoSlice";
import { useDispatch } from "react-redux";

const AddToDo = () => {
  const [title, setTitle] = useState("");
  const dispatch = useDispatch();

  const handleAddToDo = () => {
    if (!title.trim()) return;

    dispatch(addTodo(title));
    setTitle("");
  };

  return (
    <div className="flex flow-row gap-10">
      <div className="flex-8">
        <p className="text-sm text-blue-400">What do you want to do?</p>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border-b-2 border-blue-500 focus:outline-none focus:border-blue-400 py-1"
        />
      </div>

      <div className="flex-2">
        <button
          className="h-12 w-12 flex items-center justify-center bg-blue-700 text-white text-2xl rounded-full cursor-pointer"
          onClick={handleAddToDo}
        >
          +
        </button>
      </div>
    </div>
  );
};

export default AddToDo;
