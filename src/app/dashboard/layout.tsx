"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  useEffect(() => {
    if (sessionStorage.getItem("host_auth") !== "1") {
      router.replace("/login");
    }
  }, [router]);

  return <>{children}</>;
}
