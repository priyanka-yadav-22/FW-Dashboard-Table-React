import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.scss'

import App from './App.tsx'
import {createBrowserRouter, Navigate, RouterProvider} from "react-router-dom";
import Dashboard from "./components/Dashboard/Dashboard";

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            { index: true, element: <Navigate to="/dashboard" replace /> },        // default to dashboard
            { path: "/dashboard", element: <Dashboard /> }
        ],
    },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <RouterProvider router={router} />
  </StrictMode>,
)
