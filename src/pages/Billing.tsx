import { BILLING_PLANS } from "../constants";
import { Button } from "../components/Button";

export default function Billing() {

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <h1 className="text-4xl font-bold mb-2 text-slate-900 dark:text-white">Assinatura</h1>
      <p className="text-slate-600 dark:text-slate-400 mb-10">Escolha o plano ideal para o seu negócio</p>

      <div className="grid md:grid-cols-3 gap-6">
        {BILLING_PLANS.map((plan) => (
          <div
            key={plan.id}
            className={`bg-white dark:bg-slate-900 rounded-3xl p-8 border-2 transition ${
              plan.isCurrent
                ? "border-blue-600 shadow-xl dark:shadow-blue-500/10"
                : "border-slate-200 dark:border-slate-800"
            }`}
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className={`text-2xl font-semibold text-slate-900 dark:text-white`}>
                  {plan.name}
                </h3>
                {plan.isCurrent && (
                  <span className="text-xs bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full">
                    Atual
                  </span>
                )}
              </div>
              <div className="text-right">
                <span className="text-5xl font-bold text-slate-900 dark:text-white">
                  R${plan.price}
                </span>
                <span className="text-slate-500 dark:text-slate-400">
                  {plan.period}
                </span>
              </div>
            </div>

            <ul className="mt-8 space-y-4">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span className="text-slate-700 dark:text-slate-300">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-10">
              {plan.isCurrent ? (
                <Button variant="secondary" fullWidth disabled>
                  Plano atual
                </Button>
              ) : (
                <Button fullWidth>Assinar agora</Button>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center text-sm text-slate-500 dark:text-slate-400">
        Cancelamento a qualquer momento • 14 dias de garantia
      </div>
    </div>
  );
}