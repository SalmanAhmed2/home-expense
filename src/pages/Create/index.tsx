import { useNavigate, useParams } from "react-router";
import { message } from "antd";
import { ArrowLeftOutlined, DoubleLeftOutlined } from "@ant-design/icons";
import { useExpenseData } from "../../hooks";
import { PageLayout, StatCard, NavigationButtons, LoadingSpinner } from "../../components/common";
import ExpenseForm from "../../components/forms/ExpenseForm";
import { ROUTES, MESSAGES } from "../../constants";
import { ExpenseFormValues } from "../../types";

const Create = () => {
  const { id } = useParams<{ id: string }>();
  const navigation = useNavigate();
  const { totalIncome, totalExpenses, loading, addExpense } = useExpenseData(id);

  const remaining = Number(totalIncome) - totalExpenses;

  const handleSubmit = async (values: ExpenseFormValues) => {
    const success = await addExpense(values);
    if (success) {
      message.success(MESSAGES.RECORD_ADDED);
      navigation(ROUTES.EXPENSE(id!));
    }
  };

  const navButtons = [
    {
      label: "Expense list",
      icon: <ArrowLeftOutlined />,
      onClick: () => navigation(ROUTES.EXPENSE(id!)),
      className: "bg-red-700 text-white",
    },
    {
      label: "Income list",
      icon: <DoubleLeftOutlined />,
      onClick: () => navigation(ROUTES.HOME),
      className: "bg-green-900 text-white",
    },
  ];

  return (
    <PageLayout>
      {loading ? (
        <div className="h-[96px] flex items-center justify-start">
          <LoadingSpinner />
        </div>
      ) : (
        totalIncome &&
        totalExpenses !== undefined && (
          <div className="flex justify-between gap-5 w-full px-4">
            <StatCard
              label="Total Income"
              amount={Number(totalIncome)}
              variant="income"
            />
            <StatCard
              label="Remaining"
              amount={remaining}
              variant="remaining"
            />
          </div>
        )
      )}

      <div className="mt-4 h-3/4 w-full flex flex-col items-center">
        <h1 className="text-gray-900 text-2xl font-semibold">Create Form</h1>
        <NavigationButtons buttons={navButtons} />
        <ExpenseForm onSubmit={handleSubmit} loading={loading} />
      </div>
    </PageLayout>
  );
};

export default Create;
