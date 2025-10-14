"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/outline";
import { Domine } from "next/font/google";

const domaine = Domine({
    subsets: ["latin"],
    weight: ["400", "700"],
    display: "swap",
});

export default function LoginPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        username: "",
        password: "",
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle login logic here
        console.log("Login attempt:", formData);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 flex flex-col">
            {/* Back to Home Link */}
            <div className="px-8 py-12">
                <Link
                    href="/"
                    className="inline-flex items-center text-slate-600 hover:text-slate-800 transition-all duration-300 hover:scale-105"
                >
                    <svg
                        className="w-5 h-5 mr-3"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 19l-7-7 7-7"
                        />
                    </svg>
                    <span className="font-medium">Back to Home</span>
                </Link>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex items-center justify-center px-8 py-16">
                <div className="w-full max-w-md">
                        <div className="text-center mb-16">
                            <div className="flex justify-center mb-8">
                                <div className="relative w-28 h-28 sm:w-36 sm:h-36 p-4 bg-slate-50 rounded-3xl shadow-lg">
                                    <Image
                                        src="/images/influalink.png"
                                        alt="Influalink"
                                        fill
                                        className="object-contain"
                                        priority
                                    />
                                </div>
                            </div>
                            <h1 className={`${domaine.className} text-3xl font-bold text-slate-800 mb-4`}>
                                Welcome Back
                            </h1>
                            <p className="text-slate-600 text-lg">
                                Sign in to your account
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-10">
                            {/* Username Input */}
                            <div>
                                <label htmlFor="username" className="block text-sm font-semibold text-slate-700 mb-4">
                                    Username
                                </label>
                                <input
                                    type="text"
                                    id="username"
                                    name="username"
                                    value={formData.username}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-6 py-5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-slate-400 focus:border-slate-400 transition-all duration-300 bg-white text-slate-900 placeholder-slate-400 shadow-sm hover:shadow-md focus:shadow-lg"
                                    placeholder="Enter your username"
                                />
                            </div>

                            {/* Password Input */}
                            <div>
                                <div className="flex items-center justify-between mb-4">
                                    <label htmlFor="password" className="block text-sm font-semibold text-slate-700">
                                        Password
                                    </label>
                                    <Link
                                        href="/forgot-password"
                                        className="text-sm text-slate-600 hover:text-slate-800 font-medium transition-all duration-200 hover:underline"
                                    >
                                        Forgot password?
                                    </Link>
                                </div>
                                <div className="relative">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        id="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-6 py-5 pr-14 border border-slate-300 rounded-xl focus:ring-2 focus:ring-slate-400 focus:border-slate-400 transition-all duration-300 bg-white text-slate-900 placeholder-slate-400 shadow-sm hover:shadow-md focus:shadow-lg"
                                        placeholder="Enter your password"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-5 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-all duration-200 hover:scale-110"
                                        aria-label={showPassword ? "Hide password" : "Show password"}
                                    >
                                        {showPassword ? (
                                            <EyeSlashIcon className="w-5 h-5" />
                                        ) : (
                                            <EyeIcon className="w-5 h-5" />
                                        )}
                                    </button>
                                </div>
                            </div>

                            {/* Login Button */}
                            <button
                                type="submit"
                                className="w-full bg-slate-600 hover:bg-slate-700 active:bg-slate-800 text-white py-5 px-6 rounded-xl font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:outline-none"
                            >
                                Sign In
                            </button>
                        </form>

                        {/* Register Link */}
                        <div className="mt-12 text-center">
                            <p className="text-slate-600 text-base">
                                Don&apos;t have an account?{" "}
                                <Link
                                    href="/register"
                                    className="text-slate-700 hover:text-slate-900 font-semibold transition-all duration-200 hover:underline decoration-2 underline-offset-2"
                                >
                                    Become a part of our network
                                </Link>
                            </p>
                        </div>

                        {/* Support Link */}
                        <div className="mt-16 text-center">
                            <Link
                                href="https://wa.me/6281280031995"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center text-slate-500 hover:text-slate-700 transition-all duration-300 hover:scale-105 bg-slate-50 hover:bg-slate-100 px-5 py-3 rounded-full shadow-sm hover:shadow-md"
                            >
                                <svg
                                    className="w-5 h-5 mr-3"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.742.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
                                </svg>
                                <span className="font-medium">Need live support?</span>
                            </Link>
                        </div>
                </div>
            </div>
        </div>
    );
}
