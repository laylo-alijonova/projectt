import React from "react";
import { useSelector } from "react-redux";

function Data() {
  const items = useSelector((state) => state.data.items);

  return (
    <div>
      <h3>Malumotlar</h3>
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default Data;
