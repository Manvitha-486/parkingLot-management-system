import { dbConnect } from "@/lib/db";
import Book from "@/models/book";
import { NextResponse } from "next/server";

export async function GET() {
  await dbConnect();
  const books = await Book.find();
  return NextResponse.json(books);
}

export async function POST(req) {
  try {
    const { title, author, category } = await req.json();
    await dbConnect();
    const newBook = await Book.create({ title, author, category });
    return NextResponse.json(newBook);
  } catch (error) {
    return NextResponse.json({ error: "Error adding book" }, { status: 500 });
  }
}
