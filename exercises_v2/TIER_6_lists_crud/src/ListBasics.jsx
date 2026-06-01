import { useState } from "react";

function ListBasics() {
  const [students] = useState([
    { id: 1, name: "Minh", age: 20 },
    { id: 2, name: "An", age: 21 },
    { id: 3, name: "Linh", age: 19 }
  ]);

  const avgAge =
    students.reduce((sum, s) => sum + s.age, 0) /
    students.length;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Danh sách sinh viên</h2>

      {students.map((student, index) => (
        <div
          key={student.id}
          style={{
            color:
              student.age >= 20
                ? "green"
                : "black",
            marginBottom: "5px"
          }}
        >
          {index + 1}. {student.name} - {student.age} tuổi
        </div>
      ))}

      <h3>
        Tuổi trung bình:
        {" "}
        {avgAge.toFixed(1)}
      </h3>
    </div>
  );
}

export default ListBasics;