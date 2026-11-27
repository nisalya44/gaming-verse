import type { Metadata } from "next";
import { AccountPanel } from "@/components/account/AccountPanel";

export const metadata: Metadata = { title: "Your account" };

export default function AccountPage() {
  return (
    <div className="container-page min-h-[60vh] pt-10">
      <h1 className="display mb-6 text-4xl sm:text-5xl">Your account</h1>
      <div className="max-w-md">
        <AccountPanel />
      </div>
    </div>
  );
}
