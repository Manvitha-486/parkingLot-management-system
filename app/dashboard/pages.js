import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const cookieStore = cookies();
  const token = cookieStore.get("lms_token")?.value;

  if (!token) {
    redirect("/signin");
  }

  try {
    jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    redirect("/signin");
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <h1 className="text-3xl font-bold text-blue-600 mb-4">
        🎉 Welcome to your Dashboard!
      </h1>
      <p className="text-gray-700">
        You are successfully signed in to your Library Management System.
      </p>
    </div>
  );
}
