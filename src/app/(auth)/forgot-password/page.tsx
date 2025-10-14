import Link from 'next/link';

export default function ForgotPassword() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-gray-900 mb-4">Forgot Password</h1>
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">Reset Your Password</h2>
        <p className="text-gray-600 mb-8">
          Enter your email address and we&apos;ll send you a link to reset your password.
        </p>
        <Link
          href="/login"
          className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors"
        >
          Back to Login
        </Link>
      </div>
    </div>
  );
}
