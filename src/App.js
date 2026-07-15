import { useEffect, useState } from "react";

function App() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/students")
      .then((res) => res.json())
      .then((data) => setStudents(data));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Students List</h1>

      {students.map((student) => (
        <div key={student.id}>
          {student.id} - {student.name}
        </div>
      ))}
    </div>
  );
}

export default App;