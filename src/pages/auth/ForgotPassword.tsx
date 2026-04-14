import { useState } from "react";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../../firebase/config";
import { Link } from "react-router-dom";
import { FormInput } from "../../components/FormInput";
import { Button } from "../../components/Button";
import { Card } from "../../components/Card";
import { getAuthErrorMessage } from "../../utils";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      await sendPasswordResetEmail(auth, email);
      setSuccess(true);
    } catch (err: any) {
      setError(getAuthErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 flex items-center justify-center p-6">
      <Card className="max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-blue-600 dark:text-blue-400">
            NeutroSaaS
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-2">
            Recuperar senha
          </p>
        </div>

        {success ? (
          <div className="text-center">
            <div className="text-green-600 dark:text-green-400 mb-4">
              ✅ Email enviado!
            </div>
            <p className="text-slate-600 dark:text-slate-400">
              Verifique sua caixa de entrada e siga as instruções.
            </p>
            <Link
              to="/login"
              className="mt-6 inline-block text-blue-600 dark:text-blue-400 hover:underline"
            >
              Voltar para login
            </Link>
          </div>
        ) : (
          <>
            {error && (
              <div className="bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 p-3 rounded-xl mb-6 text-sm">
                {error}
              </div>
            )}
            <form onSubmit={handleReset} className="space-y-6">
              <FormInput
                label="Email"
                type="email"
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <Button type="submit" disabled={loading} fullWidth>
                {loading ? "Enviando..." : "Enviar link de recuperação"}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <Link
                to="/login"
                className="text-blue-600 dark:text-blue-400 hover:underline text-sm"
              >
                Voltar para login
              </Link>
            </div>
          </>
        )}
      </Card>
    </div>
  );
}