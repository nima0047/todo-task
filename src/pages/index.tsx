import { RootState } from "@/store";
import { useDispatch, useSelector } from "react-redux";

const Home = () => {
  const todos = useSelector((state: RootState) => state.todo.items);

  console.log(todos);

  return <div className="h-10 w-10 bg-red-400"></div>;
};

export default Home;
