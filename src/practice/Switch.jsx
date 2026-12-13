const Switch = ({ student }) => {
  if (!student) {
    return <section><h2>No student data</h2></section>
  }

  return (
    <section>
      <h2>Student Details</h2>
      <p>Id: {student.id}</p>
      <p>First Name: {student.firstName}</p>
      <p>Last Name: {student.lastName}</p>
      <p>Roll No: {student.rollno}</p>
      <p>College: {student.clg}</p>
    </section>
  )
}

export default Switch
