import { ErrorPopup } from "./error-popup"
import { Link } from "react-router-dom"
import { Mail, Lock, LogIn } from "lucide-react"

export const SignIn = ({ image, handlesigninform, handlesigninsubmit, targetedstate, statevalue, redirectpath }) => {
    return (
        <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
            {/* Animated Circle Background */}
            <div className="absolute inset-0 w-full h-full overflow-hidden">
                {/* Large circles */}
                <div className="absolute -top-40 -left-40 w-96 h-96 bg-gradient-to-br from-blue-300 to-indigo-300 opacity-40 rounded-full blur-3xl animate-float"></div>
                <div className="absolute top-40 -right-40 w-[28rem] h-[28rem] bg-gradient-to-br from-indigo-300 to-purple-300 opacity-50 rounded-full blur-3xl animate-float-delay-1"></div>
                <div className="absolute -bottom-40 left-1/3 w-96 h-96 bg-gradient-to-br from-purple-300 to-pink-300 opacity-40 rounded-full blur-3xl animate-float-delay-2"></div>

                {/* Medium circles */}
                <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-gradient-to-br from-pink-200 to-rose-300 opacity-35 rounded-full blur-2xl animate-pulse-slow"></div>
                <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-br from-blue-200 to-cyan-300 opacity-40 rounded-full blur-2xl animate-pulse-slow-delay"></div>

                {/* Small circles */}
                <div className="absolute top-1/2 left-1/2 w-56 h-56 bg-gradient-to-br from-indigo-300 to-violet-300 opacity-45 rounded-full blur-xl animate-bounce-slow"></div>

                {/* Extra floating circles for more effect */}
                <div className="absolute top-2/3 left-1/4 w-40 h-40 bg-gradient-to-br from-teal-200 to-blue-300 opacity-30 rounded-full blur-2xl animate-float"></div>
                <div className="absolute top-1/3 right-1/3 w-52 h-52 bg-gradient-to-br from-violet-200 to-fuchsia-300 opacity-35 rounded-full blur-2xl animate-pulse-slow"></div>
            </div>

            {/* Error Popup */}
            {targetedstate.error.status && <ErrorPopup error={targetedstate.error.message} />}

            {/* Main Content */}
            <div className="relative z-10 w-full max-w-md mx-auto px-4 sm:px-4 lg:px-4">
                <div className="w-full">
                    {/* Welcome Header */}
                    <div className="text-center mb-4">
                        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
                            Welcome Back!
                        </h1>
                        <p className="text-lg md:text-lg text-gray-600">
                            Sign in to continue to your dashboard
                        </p>
                    </div>

                    {/* Login Form Card */}
                    <div className="backdrop-blur-sm bg-white/80 border border-gray-200 rounded-3xl shadow-2xl p-4 md:p-6">
                            {/* Header */}
                            <div className="text-center mb-6">
                                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl mb-4 shadow-lg">
                                    <LogIn className="w-8 h-8 text-white" />
                                </div>
                                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
                                    Sign In
                                </h2>
                                <p className="text-gray-600 text-sm md:text-base">
                                    Enter your credentials to access your account
                                </p>
                            </div>

                            {/* Form */}
                            <form className="space-y-6" onSubmit={handlesigninsubmit}>
                                {/* Email Field */}
                                <div className="space-y-2">
                                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700">
                                        Email Address
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                            <Mail className="h-5 w-5 text-gray-400" />
                                        </div>
                                        <input
                                            id="email"
                                            name="email"
                                            type="email"
                                            required
                                            autoComplete="email"
                                            value={statevalue.email}
                                            onChange={handlesigninform}
                                            placeholder="you@example.com"
                                            className="block w-full pl-12 pr-4 py-3 bg-white border border-gray-300 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-300"
                                        />
                                    </div>
                                </div>

                                {/* Password Field */}
                                <div className="space-y-2">
                                    <div className="flex items-center justify-between">
                                        <label htmlFor="password" className="block text-sm font-semibold text-gray-700">
                                            Password
                                        </label>
                                        <Link
                                            to={redirectpath}
                                            className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors duration-300"
                                        >
                                            Forgot password?
                                        </Link>
                                    </div>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                            <Lock className="h-5 w-5 text-gray-400" />
                                        </div>
                                        <input
                                            id="password"
                                            name="password"
                                            type="password"
                                            required
                                            autoComplete="current-password"
                                            value={statevalue.password}
                                            onChange={handlesigninform}
                                            placeholder="••••••••"
                                            className="block w-full pl-12 pr-4 py-3 bg-white border border-gray-300 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-300"
                                        />
                                    </div>
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    className="group relative w-full flex items-center justify-center gap-2 py-3.5 px-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold text-base shadow-lg hover:shadow-xl hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]"
                                >
                                    <span>Sign In</span>
                                    <LogIn className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" />
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

            {/* Custom Animations */}
            <style jsx>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0px) translateX(0px); }
                    33% { transform: translateY(-30px) translateX(20px); }
                    66% { transform: translateY(20px) translateX(-20px); }
                }
                @keyframes float-delay-1 {
                    0%, 100% { transform: translateY(0px) translateX(0px); }
                    33% { transform: translateY(20px) translateX(-30px); }
                    66% { transform: translateY(-20px) translateX(20px); }
                }
                @keyframes float-delay-2 {
                    0%, 100% { transform: translateY(0px) translateX(0px); }
                    33% { transform: translateY(-20px) translateX(-20px); }
                    66% { transform: translateY(30px) translateX(30px); }
                }
                @keyframes pulse-slow {
                    0%, 100% { opacity: 0.3; transform: scale(1); }
                    50% { opacity: 0.5; transform: scale(1.1); }
                }
                @keyframes pulse-slow-delay {
                    0%, 100% { opacity: 0.4; transform: scale(1); }
                    50% { opacity: 0.6; transform: scale(1.15); }
                }
                @keyframes bounce-slow {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-20px); }
                }
                .animate-float {
                    animation: float 20s ease-in-out infinite;
                }
                .animate-float-delay-1 {
                    animation: float-delay-1 25s ease-in-out infinite;
                }
                .animate-float-delay-2 {
                    animation: float-delay-2 30s ease-in-out infinite;
                }
                .animate-pulse-slow {
                    animation: pulse-slow 8s ease-in-out infinite;
                }
                .animate-pulse-slow-delay {
                    animation: pulse-slow-delay 10s ease-in-out infinite;
                }
                .animate-bounce-slow {
                    animation: bounce-slow 6s ease-in-out infinite;
                }
            `}</style>
        </div>
    )
}