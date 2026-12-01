
import { useState } from "react";
import "./StudentManagement.css";

function StudentManagement() {
  const [search, setSearch] = useState("");

  const students = [
    { roll: "TIIS-001", name: "Ali Ahmed", class: "Grade 5", section: "A", status: "Active" },
    { roll: "TIIS-002", name: "Ayesha Khan", class: "Grade 6", section: "B", status: "Active" },
    { roll: "TIIS-003", name: "Hassan Malik", class: "Grade 4", section: "A", status: "Pending" },
    { roll: "TIIS-004", name: "Fatima Noor", class: "Grade 7", section: "C", status: "Active" },
    { roll: "TIIS-005", name: "Usman Ali", class: "Grade 8", section: "B", status: "Active" },
    { roll: "TIIS-006", name: "Zara Ahmed", class: "Grade 5", section: "A", status: "Pending" },
  ];

  const filteredStudents = students.filter((student) =>
    `${student.name} ${student.roll} ${student.class}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <main className="student-management">
      <header className="sm-header">
        <div>
          <span>TIIS ADMINISTRATION / STUDENTS</span>
          <h1>Student Management</h1>
          <p>Manage and monitor student information.</p>
        </div>
        <div className="sm-header-icon">👨‍🎓</div>
      </header>

      <section className="sm-summary">
        <div className="sm-card">
          <span>Total Students</span>
          <h2>850</h2>
          <small>Registered students</small>
        </div>

        <div className="sm-card">
          <span>Active Students</span>
          <h2>814</h2>
          <small>Currently enrolled</small>
        </div>

        <div className="sm-card">
          <span>Pending Admissions</span>
          <h2>36</h2>
          <small>Awaiting approval</small>
        </div>
      </section>

      <section className="sm-table-section">
        <div className="sm-table-heading">
          <div>
            <h2>All Students</h2>
            <p>Student records and enrollment details</p>
          </div>

          <input
            type="search"
            placeholder="Search students..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="sm-table-wrap">
          <table className="sm-table">
            <thead>
              <tr>
                <th>Roll Number</th>
                <th>Student Name</th>
                <th>Class</th>
                <th>Section</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student.roll}>
                  <td>{student.roll}</td>
                  <td>{student.name}</td>
                  <td>{student.class}</td>
                  <td>{student.section}</td>
                  <td>
                    <span className={`sm-status ${student.status.toLowerCase()}`}>
                      {student.status}
                    </span>
                  </td>
                </tr>
              ))}

              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan="5">No students found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <p className="sm-footer">
        © 2026 TIIS · Student Management Demo
      </p>
    </main>
  );
}

export default StudentManagement;
