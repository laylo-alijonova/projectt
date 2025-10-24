import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addItem } from "../../redux/dataSlice";


function Input() {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() !== "") {
      dispatch(addItem(text));
      setText("");
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Malumot kirit"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit">Qo'shish</button>
      </form>
    </div>
  );
}

export default Input;
