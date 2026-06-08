import { Link } from "react-router-dom"
export default function Students() {
  const data = [
    {id: 1, name: "John Doe"},
    {id: 2, name: "Jane Smith"},
    {id: 3, name: "Bob Johnson"},
  ]
  return (
    <div>
      <h1>Students page</h1>
      {
        data.map(student => (
          <Link key={student.id} to={`/dashboard/students/${student.id}`}>
            {student.name}
          </Link>
        ))
      }
    </div>
  )
}