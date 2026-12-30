import { redirect } from "next/navigation";

export default function VersionsRedirectPage() {
  redirect("/koda-api/versions");
}
