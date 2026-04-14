import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase/config";
import { Link, useNavigate } from "react-router-dom";
import { LogIn, Mail, Lock } from "lucide-react";
import { FormInput } from "../../components/FormInput";
import { Button } from "../../components/Button";
import { getAuthErrorMessage } from "../../utils";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/dashboard");
    } catch (err: any) {
      setError(getAuthErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Decorator Background Blobs */}
      <div className="absolute top-10 right-10 w-72 h-72 bg-blue-600/20 rounded-full blur-3xl opacity-20" />
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-blue-600/20 rounded-full blur-3xl opacity-20" />

      <div className="w-full max-w-md relative z-10">
        {/* Card Container */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
          {/* Header with Icon */}
          <div className="px-8 pt-8 pb-6 text-center">
            <div className="mx-auto w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-4 shadow-lg">
              <LogIn className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-black text-slate-900 dark:text-white">
              Neutro
            </h1>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mt-1">
              Entre na sua conta
            </p>
          </div>

          {/* Form Container */}
          <div className="px-8 pb-8">
            {/* Error Alert */}
            {error && (
              <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 rounded-lg">
                <p className="text-sm font-medium text-red-700 dark:text-red-400">
                  {error}
                </p>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-5">
              {/* Email Input */}
              <FormInput
                label="Email"
                type="email"
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                icon={Mail}
                required
                helpText="Seu email de acesso"
              />

              {/* Password Input */}
              <FormInput
                label="Senha"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                icon={Lock}
                required
              />

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={loading}
                isLoading={loading}
                fullWidth
                size="lg"
                className="mt-7"
              >
                {loading ? "Entrando..." : "Entrar"}
              </Button>
            </form>

            {/* Links */}
            <div className="mt-8 space-y-3 text-center">
              <Link
                to="/forgot-password"
                className="block text-sm text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium"
              >
                Esqueci minha senha
              </Link>

              <div className="flex items-center justify-center gap-1">
                <span className="text-sm text-slate-600 dark:text-slate-400">
                  Novo por aqui?
                </span>
                <Link
                  to="/register"
                  className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                >
                  Criar conta
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Help Text */}
        <div className="mt-6 text-center text-sm text-slate-400 dark:text-slate-500">
          <p>
            Teste com <span className="font-mono text-slate-300">demo@example.com</span>
          </p>
        </div>
      </div>
    </div>
  );
}