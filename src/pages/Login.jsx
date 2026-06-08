import { useNavigate } from "react-router-dom"
export default function Login() {
  const navigate = useNavigate()
  function SubmitLogin() {
    window.localStorage.setItem("token", "123456789")
    navigate("/dashboard")
  }
  return (
    <div>
      <h1>Login page</h1>
      <button onClick={SubmitLogin}>Login</button>
    </div>
  )
}