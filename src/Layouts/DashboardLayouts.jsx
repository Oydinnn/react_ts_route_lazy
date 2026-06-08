import { Link, Outlet } from 'react-router-dom'
export default function DashboardLayout() {
  return (
    <div>
      <nav>
        <Link to="/dashboard">Home</Link>
        <Link to="/dashboard/students">Students</Link>
        <Link to="/dashboard/groups">Groups</Link>
      </nav>
      <div>
        <Outlet />
      </div>
    </div>
  )
}