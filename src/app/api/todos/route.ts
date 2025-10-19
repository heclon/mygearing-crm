/**
 * API Route: Todos
 * Example implementation with user-specific authorization
 */

import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { requireAuth, UnauthorizedError } from "@/lib/auth";

/**
 * GET /api/todos
 * List todos for the current user
 */
export async function GET(request: NextRequest) {
  try {
    const user = await requireAuth();
    const supabase = await createClient();

    // Users can only see their own todos (unless admin)
    let query = supabase.from("todos").select("*");

    if (user.role !== "ADMINISTRATORS") {
      query = query.eq("user_id", user.id);
    }

    const { data, error } = await query.order("created_at", {
      ascending: false,
    });

    if (error) {
      console.error("Error fetching todos:", error);
      return NextResponse.json(
        { error: "Failed to fetch todos" },
        { status: 500 },
      );
    }

    return NextResponse.json({ data, count: data?.length || 0 });
  } catch (error) {
    if (error instanceof UnauthorizedError) {
      return NextResponse.json({ error: error.message }, { status: 401 });
    }

    console.error("Unexpected error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

/**
 * POST /api/todos
 * Create a new todo for the current user
 */
export async function POST(request: NextRequest) {
  try {
    const user = await requireAuth();
    const body = await request.json();
    const { title, description, status } = body;

    if (!title) {
      return NextResponse.json({ error: "Title is required" }, { status: 400 });
    }

    const supabase = await createClient();

    const { data, error } = await supabase
      .from("todos")
      .insert([
        {
          title,
          description,
          status: status || "pending",
          user_id: user.id,
        },
      ])
      .select()
      .single();

    if (error) {
      console.error("Error creating todo:", error);
      return NextResponse.json(
        { error: "Failed to create todo" },
        { status: 500 },
      );
    }

    return NextResponse.json({ data }, { status: 201 });
  } catch (error) {
    if (error instanceof UnauthorizedError) {
      return NextResponse.json({ error: error.message }, { status: 401 });
    }

    console.error("Unexpected error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
