
import { useState } from "react";
import './App.css';
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";

function App() {
  const [ListTodo, setListTodo] = useState([]);

  let addList = (inputText) => {
    // [1,2,3]+4=[1,2,3,4]
    setListTodo([...ListTodo, inputText]);
  };

  let deleteList = (key) => {
    // Create a duplicate of the original list
    let newList = [...ListTodo];

    // Delete an item from the duplicate list
    newList.splice(key, 1);

    // Update the original list(or Reassigning the original list)
    setListTodo(newList);
  }

  return (
    <div className="main-container">
      <div className="center-container">

        <TodoInput addList={addList} />

        <h1 className="app-heading">TODO</h1>

        <hr />

        {ListTodo.map((listItem, i) => {
          return (
            <TodoList
              key={i}
              item={listItem}
              index={i}
              deleteItem={deleteList}
            />
          )
        })}

        <footer className="app-footer">
          <span>Developed by <strong>Shreyansh Kumar</strong></span>
          <span>Under Guidance of <strong>Captain Aviral Kapoor</strong></span>
        </footer>

      </div>
    </div>
  )
}

export default App;


