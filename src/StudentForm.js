import React, { useEffect, useState } from "react";

function StudentForm({ addStudent, editingStudent, updateStudent }) {
  const [form, setForm] = useState({ name: "", course: "", grade: "" });

  useEffect(() => {
    if (editingStudent) 
      {
      setForm(editingStudent);
    }
     else
       {
      setForm({ name: "", course: "", grade: "" });
    }
  }, [editingStudent]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingStudent) {
      updateStudent(editingStudent.id, form);
    } else {
      addStudent(form);
    }
    setForm({ name: "", course: "", grade: "" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} /><br />
      <input name="course" placeholder="Course" value={form.course} onChange={handleChange} /><br />
      <input name="grade" placeholder="Grade" value={form.grade} onChange={handleChange} /><br />
      <button type="submit">{editingStudent ? "Update" : "Add"}</button>
    </form>
  );
}

export default StudentForm;
