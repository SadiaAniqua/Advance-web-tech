"use client";
import { Key } from "lucide-react";
import { useState, useEffect } from "react"; // Hooks and other import 
import "./basic.css";

// Componet and JSX

function Header(){
return <h1>Welcome to React World</h1>;
}

// Props

function CourseCard({
  name, students, onAdd, onDelete,
}: {
  name: string;
  students: number;
  onAdd: () => void;
  onDelete: () => void;
}) {
  return (
    <div>
      <h3>{name}</h3>
      <p>{students} students</p>
      {students >= 40 && <p>Popular Course</p>}
      <button onClick={onAdd}>+1 student</button>
      <button onClick={onDelete}>Delete</button>
    </div>
  );
}

// State + Event and Effect

function Counter(){
  const [count,setCount] = useState(0);

  useEffect(()=>{
    document.title = "Count"+count;
  },[count] );

  return(
    <div>
      <h3>Counter: {count}</h3>
      <button onClick={()=>setCount(count+1)}>+1</button>
      <button onClick={()=>setCount(count-1)}>-1</button>
      <button onClick={()=>setCount(0)}>Reset</button>
      <p>{count >=0 ? "Positive": "Negative"}</p>
    </div>
  );
}

function CourseList() {
  const [courses, setCourses] = useState([
    { id: 1, name: "AWT", student: 40 },
    { id: 2, name: "WT", student: 39 },
  ]);
  const [newName, setName] = useState("");
  const [search, setSearch] = useState("");
  const [show, setShow] = useState(true);

  function addCourse() {
    if (newName.trim() === "") return;
    setCourses([...courses, { id: Date.now(), name: newName, student: 0 }]);
    setName("");
  }

  // 1. +1 student
  function addStudent(id: number) {
    setCourses(courses.map((c) =>
      c.id === id ? { ...c, student: c.student + 1 } : c
    ));
  }

  // 2. Delete
  function deleteCourse(id: number) {
    setCourses(courses.filter((c) => c.id !== id));
  }

  // 3. Search
  const filtered = courses.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>Courses ({courses.length})</h2>

      <input value={newName} onChange={(e) => setName(e.target.value)}
        placeholder="New Course Name" />
      <button onClick={addCourse}>Add</button>
      <button onClick={() => setShow(!show)}>{show ? "Hide" : "Show"}</button>

      <br />
      <input value={search} onChange={(e) => setSearch(e.target.value)}
        placeholder="Search courses..." />

      {show && (
        courses.length === 0 ? (
          <p>No courses yet</p>          // 4. Empty message
        ) : (
          filtered.map((c) => (
            <CourseCard
              key={c.id}
              name={c.name}
              students={c.student}
              onAdd={() => addStudent(c.id)}
              onDelete={() => deleteCourse(c.id)}
            />
          ))
        )
      )}
    </div>
  );
}

export default function ReactBasicPage(){
  return (
    <main>
      <Header/>
      <Counter/>
      <CourseList/>
    </main>
  );
}