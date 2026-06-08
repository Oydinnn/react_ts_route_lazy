import { createBrowserRouter } from "react-router-dom";
import MainLayout from "./Layouts/MainLayout";
import Home from "./pages/Home";
import About from "./pages/About";
import Login from "./pages/Login";
import DashboardLayout from "./Layouts/DashboardLayouts";
import Dashboard from "./components/Dashboard";
// import Students from "./components/Students";
import Groups from "./components/Groups";
import StudentsInfo from "./components/StudentsInfo";
import ProtectRoute from "./components/ProtectRoute";
import { lazy, Suspense } from "react";


const Students = lazy(() => import("./components/Students"))
const Loading = () => <h1>Loading...</h1>

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/about', element: <About /> },
      { path: '/login', element: <Login /> }
    ]
  },
  {
    path: 'dashboard',
    element:( <ProtectRoute><DashboardLayout /></ProtectRoute>),  
    children: [     
      {
        index: true,
        element: <Dashboard/>
        },  
      {
        path: 'students',
        element: <Suspense fallback={<Loading/>}><Students/></Suspense>
        },
      {
        path: 'groups',
        element: <Groups/>
      },
      {
        path: 'students/:id',
        element: <StudentsInfo/>
      }
    ]
  },
  {
    path: "login",
    element: <Login />
  }
])