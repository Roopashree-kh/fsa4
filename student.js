import React from "react";

class StudentRow extends React.Component {
  render() {
    const s = this.props.student;
    return (
      <tr><td>{s.slno}</td><td>{s.name}</td><td>{s.usn}</td><td>{s.tmarks}</td></tr>
    );
  }
}

class StudentsTable extends React.Component {
  render() {
    const rows = this.props.students.map((s) => <StudentRow key={s.slno} student={s} />);
    return (
      <table border="1" cellPadding="8">
        <thead><tr><th>Sl No</th><th>Student Name</th><th>USN</th><th>Total Marks</th></tr></thead>
        <tbody>{rows}</tbody>
      </table>
    );
  }
}

class StudentAddSubmit extends React.Component {
  constructor() {
    super();
    this.state = { name: "", usn: "", tmarks: "" };
    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
  }
  handleChange(e) {
    this.setState({ [e.target.name]: e.target.value });
  }
  handleSubmit(e) {
    e.preventDefault();
    this.props.addStudent(this.state);
    this.setState({ name: "", usn: "", tmarks: "" });
  }
  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <h3>Add Student</h3>
        Name: <input name="name" value={this.state.name} onChange={this.handleChange} /><br /><br />
        USN: <input name="usn" value={this.state.usn} onChange={this.handleChange} /><br /><br />
        Total Marks: <input name="tmarks" value={this.state.tmarks} onChange={this.handleChange} /><br /><br />
        <button type="submit">Add</button>
      </form>
    );
  }
}

class StudentListTable extends React.Component {
  constructor() {
    super();
    this.state = { students: [] };
    this.addStudent = this.addStudent.bind(this);
  }
  componentDidMount() {
    this.setState({
      students: [
        { slno: 1, name: "stud1", usn: "rvce1", tmarks: 150 },
        { slno: 2, name: "stud2", usn: "rvce2", tmarks: 145 }
      ]
    });
  }
  addStudent(newStudent) {
    const student = { slno: this.state.students.length + 1, ...newStudent };
    this.setState({ students: [...this.state.students, student] });
  }
  render() {
    return (
      <div style={{ padding: 20 }}>
        <h1>Student Registration Portal</h1>
        <StudentsTable students={this.state.students} />
        <StudentAddSubmit addStudent={this.addStudent} />
      </div>
    );
  }
}

export default StudentListTable;
