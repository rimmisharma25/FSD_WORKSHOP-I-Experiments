import { useEffect, useState } from "react";
import { getStudents, addStudent, deleteStudent } from "./services/studentService.js";

const initialForm = { rollNo: "", name: "", age: "", branch: "" };

export default function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadStudents() {
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    loadStudents();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setError("");
    try {
      await addStudent({ ...form, age: Number(form.age) });
      setForm(initialForm);
      setMessage("Student added");
      await loadStudents();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    setMessage("");
    setError("");
    try {
      await deleteStudent(id);
      setMessage("Student deleted");
      await loadStudents();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="container">
      <h1>Student Management System</h1>
      <p className="subtitle">MERN Stack • FSD Workshop-I (25VA351) • Rimjhim Sharma (ECE-B)</p>

      <form onSubmit={handleSubmit} className="form">
        <input
          placeholder="Roll No (e.g. CSE301)"
          value={form.rollNo}
          onChange={(e) => setForm({ ...form, rollNo: e.target.value })}
          required
        />
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          type="number"
          min="1"
          placeholder="Age"
          value={form.age}
          onChange={(e) => setForm({ ...form, age: e.target.value })}
          required
        />
        <input
          placeholder="Branch (e.g. ECE)"
          value={form.branch}
          onChange={(e) => setForm({ ...form, branch: e.target.value })}
          required
        />
        <button type="submit">Add Student</button>
      </form>

      {message && <p className="msg success">{message}</p>}
      {error && <p className="msg error">{error}</p>}

      <h2>Students</h2>
      {students.length === 0 ? (
        <p className="empty">No students found. Add a student above.</p>
      ) : (
        <ul className="list">
          {students.map((s) => (
            <li key={s._id} className="card">
              <span>
                <strong>{s.rollNo}</strong> — {s.name} — {s.age} — {s.branch}
              </span>
              <button className="btn-delete" onClick={() => handleDelete(s._id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
