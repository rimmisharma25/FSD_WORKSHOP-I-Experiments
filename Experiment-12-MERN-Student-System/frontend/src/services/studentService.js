const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

export async function getStudents() {
  const res = await fetch(`${API_BASE}/api/students`);
  if (!res.ok) throw new Error("Failed to fetch students");
  return res.json();
}

export async function addStudent(student) {
  const res = await fetch(`${API_BASE}/api/students`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to add student");
  return data;
}

export async function deleteStudent(id) {
  const res = await fetch(`${API_BASE}/api/students/${id}`, {
    method: "DELETE"
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to delete student");
  return data;
}
