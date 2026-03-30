import React from "react";

function StudentList({ students, deleteStudent, editStudent }) {
  return (
    <table border="1" cellPadding="5">
      <thead>
        <tr>
          <th>Name</th>
          <th>Course</th>
          <th>Grade</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {students.map(student => (
          <tr key={student.id}>
            <td>{student.name}</td>
            <td>{student.course}</td>
            <td>{student.grade}</td>
            <td>
              <button onClick={() => editStudent(student)}>Edit</button>
              <button onClick={() => deleteStudent(student.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default StudentList;
