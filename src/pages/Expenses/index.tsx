import { List } from "antd";
import { useNavigate, useParams } from "react-router";
import VirtualList from "rc-virtual-list";
import { ArrowLeftOutlined, PlusCircleOutlined, CalendarOutlined } from "@ant-design/icons";
import { useExpenseData } from "../../hooks";
import { PageLayout, StatCard, NavigationButtons, LoadingSpinner, EmptyState } from "../../components/common";
import { ROUTES, MESSAGES } from "../../constants";
import { Expense } from "../../types";

const Expenses = () => {
  const navigation = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { expenses, totalIncome, totalExpenses, loading } = useExpenseData(id);

  const remaining = (Number(totalIncome) || 0) - (Number(totalExpenses) || 0);

  const navButtons = [
    {
      label: "Add Expense",
      icon: <PlusCircleOutlined />,
      onClick: () => navigation(ROUTES.CREATE(id!)),
      className: "",
    },
    {
      label: "Back to Incomes",
      icon: <ArrowLeftOutlined />,
      onClick: () => navigation(ROUTES.HOME),
      className: "",
    },
  ];

  return (
    <PageLayout>
      {/* Stats Overview */}
      <div className="w-full max-w-4xl mb-8 animate-slide-up">
        <div className="flex justify-between gap-6">
          <StatCard
            label="Total Income"
            amount={Number(totalIncome)}
            variant="income"
          />
          <StatCard
            label="Remaining Balance"
            amount={remaining}
            variant="remaining"
          />
        </div>
      </div>

      {/* Navigation */}
      <div className="w-full max-w-4xl">
        <NavigationButtons buttons={navButtons} />
      </div>

      {/* Expenses List */}
      <div className="w-full max-w-4xl flex-1 flex flex-col mt-4">
        <div className="flex items-center justify-between mb-6 px-2">
          <h2 className="text-3xl font-bold text-white flex items-center gap-3">
            <span className="w-1 h-8 bg-gradient-to-b from-red-400 to-pink-500 rounded-full"></span>
            Expense Details
          </h2>
          <div className="text-slate-400 font-semibold">
            Total: Rs.{totalExpenses.toLocaleString()}
          </div>
        </div>

        {loading && <LoadingSpinner fullScreen />}

        {!loading && expenses.length === 0 && (
          <EmptyState message={MESSAGES.NO_ENTRIES} />
        )}

        {expenses.length > 0 && !loading && (
          <div className="card-modern p-4 overflow-hidden">
            <List loading={loading}>
              <VirtualList
                data={expenses}
                height={400}
                itemHeight={70}
                itemKey="id"
              >
                {(item: Expense, index: number) => (
                  <div
                    key={item.id}
                    className="
                      glass-dark rounded-2xl p-4 mb-3
                      hover-lift
                      animate-slide-in-left
                    "
                    style={{
                      animationDelay: `${index * 0.03}s`,
                      animationFillMode: 'both',
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-white mb-1">
                          {item.title}
                        </h3>
                        <p className="text-sm text-slate-400 flex items-center gap-2">
                          <CalendarOutlined />
                          {item.date}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold bg-gradient-to-r from-red-400 to-pink-500 bg-clip-text text-transparent">
                          Rs.{(Number(item.cost) || 0).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </VirtualList>
            </List>
          </div>
        )}
      </div>
    </PageLayout>
  );
};

export default Expenses;
