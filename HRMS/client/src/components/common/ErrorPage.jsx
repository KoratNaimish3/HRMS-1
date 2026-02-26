
import { AlertTriangle, Home } from "lucide-react";
import { Link, useRouteError } from "react-router-dom";

export const ErrorPage = () => {
    const error = useRouteError();
    console.error(error);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8 text-center">
                <div className="flex justify-center">
                    <div className="bg-red-100 p-4 rounded-full">
                        <AlertTriangle className="h-12 w-12 text-red-600" />
                    </div>
                </div>
                <div>
                    <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                        Oops! Something went wrong
                    </h2>
                    <p className="mt-2 text-center text-sm text-gray-600">
                        {error?.statusText || error?.message || "Unexpected Application Error"}
                    </p>
                    {error?.status === 404 && (
                        <p className="mt-2 text-center text-lg text-gray-500">
                            We couldn't find the page you're looking for.
                        </p>
                    )}
                </div>

                <div className="mt-5 sm:mt-8 sm:flex sm:justify-center">
                    <div className="rounded-md shadow">
                        <Link
                            to="/auth/HR/login"
                            className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 md:py-4 md:text-lg md:px-10"
                        >
                            <Home className="w-5 h-5 mr-2" />
                            Go Home
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};
