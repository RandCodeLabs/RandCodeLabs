import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-100 to-purple-100 p-8">
      <main className="max-w-2xl w-full space-y-6 text-center">
        <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
          Welcome to RandCode Labs
        </h1>
        <p className="text-xl text-gray-600 font-light">
          Innovative solutions for the modern era.
        </p>
        
        <nav className="mt-12 flex items-center justify-center space-x-8">
          <Link 
            href="/privacy-policy" 
            className="px-4 py-2 rounded-lg text-indigo-600 hover:text-indigo-800 hover:bg-indigo-50 transition-all duration-200"
          >
            Privacy Policy
          </Link>
          <div className="w-2 h-2 rounded-full bg-gray-300"></div>
          <Link
            href="/terms-and-conditions"
            className="px-4 py-2 rounded-lg text-indigo-600 hover:text-indigo-800 hover:bg-indigo-50 transition-all duration-200"
          >
            Terms and Conditions
          </Link>
        </nav>
      </main>
    </div>
  );
}
