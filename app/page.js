export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center">
      <h1 className="text-3xl font-bold mb-4">📚 Welcome to Library Management System</h1>
      <p className="text-gray-600 mb-8">
        Manage books, users, and borrowing easily.
      </p>

      <div className="flex gap-4">
        <a
          href="/login"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Login
        </a>
        <a
          href="/register"
          className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-300 transition"
        >
          Register
        </a>
        <a
          href="/books"
          className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition"
        >
          View Books
        </a>
      </div>
    </div>
  );
}
