/**
 * API Route: Agencies
 * Example implementation with auth guards
 */

import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import {
  requireMinimumRole,
  requireRoleAndAccount,
  UnauthorizedError,
  ForbiddenError,
  AccountMismatchError,
} from "@/lib/auth";

/**
 * GET /api/agencies
 * List all agencies for the current user's account
 * Required: AGENTS role or higher
 */
export async function GET(request: NextRequest) {
  try {
    // Require agent role or higher
    const user = await requireMinimumRole("AGENTS");

    const supabase = await createClient();

    // Build query with account filtering
    let query = supabase.from("agencies").select("*");

    // Administrators can see all agencies, others only their account
    if (user.role !== "ADMINISTRATORS") {
      query = query.eq("account_id", user.accountId);
    }

    const { data, error } = await query;

    if (error) {
      console.error("Error fetching agencies:", error);
      return NextResponse.json(
        { error: "Failed to fetch agencies" },
        { status: 500 },
      );
    }

    return NextResponse.json({ data, count: data?.length || 0 });
  } catch (error) {
    if (error instanceof UnauthorizedError) {
      return NextResponse.json({ error: error.message }, { status: 401 });
    }

    if (error instanceof ForbiddenError) {
      return NextResponse.json({ error: error.message }, { status: 403 });
    }

    console.error("Unexpected error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

/**
 * POST /api/agencies
 * Create a new agency
 * Required: MANAGERS role or higher + matching account_id
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, account_type, email, abn, phone, address, account_id } = body;

    // Validate required fields
    if (!name || !email || !abn || !phone || !account_id) {
      return NextResponse.json(
        {
          error: "Missing required fields: name, email, abn, phone, account_id",
        },
        { status: 400 },
      );
    }

    // Require MANAGERS role AND matching account
    const user = await requireRoleAndAccount(
      ["MANAGERS", "ADMINISTRATORS"],
      account_id,
    );

    const supabase = await createClient();

    const { data, error } = await supabase
      .from("agencies")
      .insert([
        {
          name,
          account_type,
          email,
          abn,
          phone,
          address,
          account_id,
        },
      ])
      .select()
      .single();

    if (error) {
      console.error("Error creating agency:", error);
      return NextResponse.json(
        { error: "Failed to create agency" },
        { status: 500 },
      );
    }

    return NextResponse.json({ data }, { status: 201 });
  } catch (error) {
    if (error instanceof UnauthorizedError) {
      return NextResponse.json({ error: error.message }, { status: 401 });
    }

    if (error instanceof ForbiddenError) {
      return NextResponse.json({ error: error.message }, { status: 403 });
    }

    if (error instanceof AccountMismatchError) {
      return NextResponse.json({ error: error.message }, { status: 403 });
    }

    console.error("Unexpected error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
