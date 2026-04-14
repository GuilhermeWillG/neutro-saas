import { useState } from "react";
import { updateProfile, updateEmail } from "firebase/auth";
import { auth } from "../firebase/config";
import { useAuth } from "../contexts/AuthContext";
import { FormInput } from "../components/FormInput";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { ERROR_MESSAGES, SUCCESS_MESSAGES } from "../constants";

export default function Settings() {
  const { user } = useAuth();
  const [name, setName] = useState(user?.displayName || "");
  const [email, setEmail] = useState(user?.email || "");
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!user) return;
    setSaving(true);

    try {
      if (name !== user.displayName) {
        await updateProfile(user, { displayName: name });
      }
      if (email !== user.email) {
        await updateEmail(user, email);
      }
      alert(SUCCESS_MESSAGES.SETTINGS_SAVED);
    } catch (err) {
      alert(ERROR_MESSAGES.SETTINGS_SAVE_ERROR);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-4xl font-bold mb-10">Configurações da Conta</h1>

      <Card>
        <FormInput
          label="Nome"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <FormInput
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-8"
        />

        <div className="mt-8">
          <Button
            onClick={handleSave}
            disabled={saving}
            fullWidth
          >
            {saving ? "Salvando..." : "Salvar alterações"}
          </Button>
        </div>
      </Card>

      <div className="mt-12 text-center text-sm text-red-600 hover:underline cursor-pointer" onClick={() => auth.signOut()}>
        Sair da conta
      </div>
    </div>
  );
}