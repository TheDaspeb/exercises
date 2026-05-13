import SmartCounter from "./exercises/SmartCounter";
import RegisterForm from "./exercises/RegisterForm";
import UserSearch from "./exercises/UserSearch";
import TodoList from "./exercises/TodoApp";
import UserList from "./exercises/UserList";

function App() {
  return (
    <div>
      <SmartCounter />
      <hr />
      <RegisterForm />
      <hr/>
      <UserSearch />
      <hr/>
      <TodoList />
      <hr/>
      <UserList />
    </div>
  );
}

export default App;