import AddToDo from "@/components/AddToDo";
import CompletedToDos from "@/components/CompletedToDos";
import Container from "@/components/Container";
import Header from "@/components/Header";
import { CheckIcon, DocumentIcon, ListIcon } from "@/components/icons";
import ToDoList from "@/components/ToDoList";

const Home = () => {
  return (
    <div>
      <Header />

      <div className="flex flex-col gap-10 mt-10 mx-auto w-[800px]">
        <Container
          icon={DocumentIcon}
          iconBackgroundColor="#4698d9"
          iconColor="#fff"
          iconSize={32}
          title="add item"
        >
          <AddToDo />
        </Container>

        <Container
          icon={ListIcon}
          iconBackgroundColor="#f5ad0d"
          iconColor="#fff"
          iconSize={32}
          title="to-do list"
        >
          <ToDoList />
        </Container>

        <Container
          icon={CheckIcon}
          iconBackgroundColor="#1cc745"
          iconColor="#fff"
          iconSize={32}
          title="completed"
        >
          <CompletedToDos />
        </Container>
      </div>
    </div>
  );
};

export default Home;
