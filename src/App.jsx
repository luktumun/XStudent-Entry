import React, { useState } from "react";

const grades = Array.from({ length: 12 }, (_, index) => String(index + 1));

function App() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [grade, setGrade] = useState("");
  const [students, setStudents] = useState([]);
  const [nextStudentId, setNextStudentId] = useState(0);

  function clearForm() {
    setName("");
    setAge("");
    setGrade("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    setStudents((currentStudents) => [
      ...currentStudents,
      { id: nextStudentId, name: name.trim(), age, grade },
    ]);
    setNextStudentId((id) => id + 1);
    clearForm();
  }

  function removeStudent(id) {
    setStudents((currentStudents) =>
      currentStudents.filter((student) => student.id !== id),
    );
  }

  return (
    <main className="page">
      <section className="student-card" aria-labelledby="page-title">
        <header className="page-header">
          <h1 id="page-title">Student Entry Form</h1>
          <p>Add students and review the list below.</p>
        </header>

        <form className="student-form" onSubmit={handleSubmit}>
          <div className="field-row">
            <div className="field">
              <label htmlFor="student-name">Name</label>
              <input
                id="student-name"
                name="name"
                type="text"
                placeholder="e.g. MS Dhoni"
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="student-age">Age</label>
              <input
                id="student-age"
                name="age"
                type="number"
                min="1"
                placeholder="e.g. 14"
                value={age}
                onChange={(event) => setAge(event.target.value)}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="student-grade">Grade</label>
              <select
                id="student-grade"
                name="grade"
                value={grade}
                onChange={(event) => setGrade(event.target.value)}
                required
              >
                <option value="" disabled>
                  Select grade
                </option>
                {grades.map((gradeOption) => (
                  <option key={gradeOption} value={gradeOption}>
                    {gradeOption}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit">Add Student</button>
            <button className="clear-button" type="button" onClick={clearForm}>
              Clear
            </button>
          </div>
        </form>

        <section className="student-list" aria-label="Student list">
          {students.length === 0 ? (
            <p className="empty-state">No students added yet.</p>
          ) : (
            <ul>
              {students.map((student) => (
                <li className="student-item" key={student.id}>
                  <span>{student.name}</span>
                  <span>{student.age}</span>
                  <span>Class {student.grade}</span>
                  <button
                    className="remove-button"
                    type="button"
                    onClick={() => removeStudent(student.id)}
                    aria-label={`Remove ${student.name}`}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </section>
    </main>
  );
}

export default App;
