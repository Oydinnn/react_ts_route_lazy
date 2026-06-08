import { useParams } from "react-router-dom"
export default function StudentsInfo() {
  const {id} = useParams()
  return (
    <div>
      <h1>Students Info page</h1>
      <p>Student ID: {id}</p>
    </div>
  )
}