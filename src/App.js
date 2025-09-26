import React, { useState } from 'react'
import './App.css';

export default function App() {
  const [input, setInput] = useState("");
  const [items, setItems] = useState([]);

  const submitHandler = (evt) => {
    evt.preventDefault();

    if (input.trim() === "") {
      alert("empty task is invalid!!!");
    }

    else if (!items.includes(input)) {
      setItems([...items, input])
      setInput("");
    } else {
      alert("Name already exists!!");
    }

  }

  let list = items.map((value, index) => {
    return (<ToDoListItems value={value} indexNumber={index} items={items} setItems={setItems} />);
  })

  return (
    <>

      <div className="container">
        <h1> Todo list </h1>
        <form onSubmit={submitHandler}>
          <div className="d-flex align-items-center gap-2">
            <div className="input-group w-25">
              <input
                type="text"
                value={input}
                className="form-control"
                onChange={(e) => setInput(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-primary">Add task</button>
          </div>
        </form>
      </div>

      <div className="container">
        <h2>Tasks</h2>
        <ol>
          {list}
        </ol>
      </div>
    </>
  )
}

function ToDoListItems({ value, indexNumber, items, setItems }) {
  const [state, setState] = useState(false);
  const checkState = () => {
    setState(!state);
  }
  const deleteRow = () => {
    let finalData = items.filter((_, i) => i != indexNumber)
    setItems(finalData);
    setState(!state);
  }
  return (
    <div className="container" style={{ border: "1px solid grey", padding: "20px" }}>
      <li className={(state) ? 'onComplete' : ''} style={{ display: "flex", justifyContent: "space-between" }} >
        <span>{value}</span>
        <div className="">
          <button type="button" onClick={checkState} class="btn btn-success ms-4 " >Complete</button>
          <button type="button" class="btn btn-danger mx-2" onClick={deleteRow}>Delete</button>
        </div>
      </li>
    </div>

  )
}
