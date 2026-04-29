"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getSession } from "@/lib/storage";

type Props = {
  children: React.ReactNode;
};

/**
 * Wraps a page that requires an active session.
 * Redirects to /login immediately if no session is found.
 * Renders nothing until the session check is complete to avoid flash.
 */
export default function ProtectedRoute({ children }: Props) {
  const router = useRouter();
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const session = getSession();
    if (!session) {
      router.replace("/login");
    } else {
      setChecked(true);
    }
  }, [router]);

  if (!checked) return null;

  return <>{children}</>;
}
