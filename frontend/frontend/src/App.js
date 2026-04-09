import React, { useState } from "react";
import AddStudent from "./components/AddStudent";
import StudentList from "./components/StudentList";

function App() {
  const [refresh, setRefresh] = useState(false);

  const reload = () => setRefresh(!refresh);

  return (
    <div>
      <h1>Student Management System</h1>
      <AddStudent refresh={reload} />
      <StudentList refresh={refresh} />
    </div>
  );
}

export default App;