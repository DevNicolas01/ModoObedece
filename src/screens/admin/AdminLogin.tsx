import { useState } from "react";
import { Lock, ShieldAlert } from "lucide-react";
import { setAdminMode } from "../../lib/adminMode";
import { navigate } from "../../lib/router";

const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD;

export function AdminLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  const configured = Boolean(ADMIN_PASSWORD);

  function handleSubmit() {
    if (!configured) return;
    if (password === ADMIN_PASSWORD) {
      setAdminMode(true);
      navigate("/admin", true);
    } else {
      setError(true);
      setPassword("");
    }
  }

  return (
    <div className="flex min-h-dvh items-center justify-center bg-ink px-5">
      <div className="w-full max-w-xs rounded-2xl bg-cream p-6">
        <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-ink/10 text-ink">
          <Lock size={20} />
        </div>
        <h1 className="text-center text-lg font-semibold text-ink">Acesso restrito</h1>

        {!configured ? (
          <p className="mt-4 flex items-start gap-2 rounded-xl bg-terracotta/10 p-3 text-xs text-terracotta-dark">
            <ShieldAlert size={16} className="mt-0.5 flex-shrink-0" />
            VITE_ADMIN_PASSWORD não está configurada no .env — defina uma senha
            para liberar esta área.
          </p>
        ) : (
          <>
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError(false);
              }}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
              placeholder="Senha"
              autoFocus
              className={`mt-4 w-full rounded-xl border-2 bg-white px-4 py-3 text-ink outline-none transition-colors ${
                error ? "border-red-400" : "border-cream-dark focus:border-terracotta"
              }`}
            />
            {error && (
              <p className="mt-1.5 text-xs text-red-500">Senha incorreta.</p>
            )}
            <button
              onClick={handleSubmit}
              disabled={!password}
              className="mt-3 w-full rounded-xl bg-terracotta px-4 py-3 text-sm font-semibold text-cream transition-colors hover:bg-terracotta-dark disabled:opacity-40"
            >
              Entrar
            </button>
          </>
        )}
      </div>
    </div>
  );
}
