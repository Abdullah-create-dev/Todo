import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../features/todoslice";

const TodoInput = () => {

  const [text, setText] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    if(text !== ""){
      dispatch(addTodo(text));
      setText("");
    }
  };

  return (
    <div>
      <input 
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter task"
      />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
};

export default TodoInput;