import { NextResponse } from "next/server";
import { site } from "@/app/data/portfolio";

/**
 * `/resume` used to serve a placeholder text file. It now forwards to the
 * hosted PDF so existing links (CVs, emails, old bookmarks) keep working.
 */
export function GET() {
  return NextResponse.redirect(site.resume, 307);
}
