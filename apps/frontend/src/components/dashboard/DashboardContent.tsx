
import SummaryCards from "./SummaryCards";
import RecentMovements from "./RecentMovements";
import BudgetOverview from "./BudgetOverview";
import SavingsGoals from "./SavingsGoals";
import AccountsOverview from "./AccountsOverview";
import FinancialChart from "./FinancialChart";

export default function DashboardContent() {
  return (
    <section className="flex-1 p-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold">
          ¡Buenos días, Diego!
        </h2>

        <p className="text-gray-500 mt-2">
          Gestiona tus finanzas, controla tus gastos y alcanza tus metas.
        </p>
      </div>

      <SummaryCards />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-6">
        <RecentMovements />
        <BudgetOverview />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-6">
        <SavingsGoals />
        <AccountsOverview />
      </div>

      <div className="mt-6">
        <FinancialChart />
      </div>
    </section>
  );
}
