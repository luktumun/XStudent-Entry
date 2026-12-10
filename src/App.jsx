import { useState } from "react";

function App() {
  const [students, setStudents] = useState([]);

  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const student = {
      name: formData.get("name").trim(),
      age: formData.get("age"),
      grade: formData.get("grade").trim(),
    };

    setStudents((currentStudents) => [...currentStudents, student]);
    event.currentTarget.reset();
    event.currentTarget.elements.name.focus();
  }

  return (
    <main className="page">
      <section className="student-card" aria-labelledby="page-title">
        <header className="page-header">
          <span className="eyebrow">STUDENT RECORDS</span>
          <h1 id="page-title">Student Entry</h1>
          <p>Add a student to your class list.</p>
        </header>

        <form className="student-form" onSubmit={handleSubmit}>
          <label htmlFor="student-name">Name</label>
          <input
            id="student-name"
            name="name"
            type="text"
            placeholder="Enter student name"
            autoComplete="name"
            required
          />

          <div className="field-row">
            <div className="field">
              <label htmlFor="student-age">Age</label>
              <input
                id="student-age"
                name="age"
                type="number"
                min="1"
                placeholder="Enter age"
                required
              />
            </div>
            <div className="field">
              <label htmlFor="student-grade">Grade</label>
              <input
                id="student-grade"
                name="grade"
                type="text"
                placeholder="Enter grade"
                required
              />
            </div>
          </div>

          <button type="submit">Add Student</button>
        </form>

        <section className="student-list" aria-labelledby="students-title">
          <div className="list-heading">
            <h2 id="students-title">Students</h2>
            <span className="student-count">{students.length}</span>
          </div>

          {students.length === 0 ? (
            <p className="empty-state">No students added yet.</p>
          ) : (
            <ul>
              {students.map((student, index) => (
                <li className="student-item" key={`${student.name}-${index}`}>
                  <span className="student-avatar" aria-hidden="true">
                    {student.name.charAt(0).toUpperCase()}
                  </span>
                  <span className="student-info">
                    <strong>{student.name}</strong>
                    <span>
                      Age {student.age} <span aria-hidden="true">·</span> Grade{" "}
                      {student.grade}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </section>
      <footer>Manage your classroom, one student at a time.</footer>
    </main>
  );
}

export default App;
