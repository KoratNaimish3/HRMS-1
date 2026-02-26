import { createBrowserRouter, Navigate, Outlet } from "react-router-dom";
import { EmployeeRoutes } from "./employeeroutes.jsx"
import { HRRoutes } from "./HRroutes.jsx";
import { ErrorPage } from "../components/common/ErrorPage.jsx";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Outlet />,
        errorElement: <ErrorPage />,
        children: [
            {
                index: true,
                element: <Navigate to="/auth/HR/login" replace />
            },
            ...EmployeeRoutes,
            ...HRRoutes,
            {
                path: "*",
                element: <ErrorPage />
            }
        ]
    }
],
    {
        future: {
            v7_relativeSplatPath: true,
            v7_fetcherPersist: true,
            v7_normalizeFormMethod: true,
            v7_partialHydration: true,
            v7_skipActionStatusRevalidation: true,
            v7_startTransition: true,
            v7_skipActionErrorRevalidation: true,
        }
    }
)