import { useEffect } from "react";
import { isAdminMode } from "../../lib/adminMode";
import { navigate } from "../../lib/router";
import { AdminPanel } from "./AdminPanel";

export function AdminGate() {
  const allowed = isAdminMode();

  useEffect(() => {
    if (!allowed) {
      navigate("/admin-login", true);
    }
  }, [allowed]);

  if (!allowed) return null;

  return <AdminPanel />;
}
