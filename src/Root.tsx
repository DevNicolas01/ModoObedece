import { useEffect } from "react";
import App from "./App";
import { usePathname } from "./lib/router";
import { AdminLogin } from "./screens/admin/AdminLogin";
import { AdminGate } from "./screens/admin/AdminGate";
import { isAdminRoute } from "./lib/adminMode";

const ROBOTS_META_ID = "robots-meta";

function useRobotsMeta(pathname: string) {
  useEffect(() => {
    let meta = document.getElementById(ROBOTS_META_ID) as HTMLMetaElement | null;
    if (!meta) {
      meta = document.createElement("meta");
      meta.id = ROBOTS_META_ID;
      meta.name = "robots";
      document.head.appendChild(meta);
    }
    meta.content = isAdminRoute(pathname) ? "noindex,nofollow" : "index,follow";
  }, [pathname]);
}

export default function Root() {
  const pathname = usePathname();
  useRobotsMeta(pathname);

  if (pathname === "/admin-login") return <AdminLogin />;
  if (isAdminRoute(pathname)) return <AdminGate />;
  return <App />;
}
