import { useState } from "react";
import { Button, Form, Input, message } from "antd";
import { useNavigate } from "react-router-dom";
import { PlusOutlined, ArrowRightOutlined, DollarOutlined } from "@ant-design/icons";
import { useIncomeData } from "../../hooks";
import { PageLayout, LoadingSpinner, EmptyState } from "../../components/common";
import { MESSAGES, ROUTES } from "../../constants";
import { IncomeWithExpenses } from "../../types";

const TotalIncomes = () => {
  const navigation = useNavigate();
  const [total, setTotal] = useState("");
  const { incomes, loading, addIncome } = useIncomeData();

  const handleSubmit = async () => {
    if (!total) {
      message.error(MESSAGES.PLEASE_ADD_INCOME);
      return;
    }
    
    const success = await addIncome(total);
    if (success) {
      setTotal("");
    }
  };

  return (
    <PageLayout>
      {/* Add Income Section */}
      <div className="w-full max-w-2xl mb-8 animate-slide-up">
        <div className="card-modern p-8 mt-10">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            <DollarOutlined className="text-cyan-400" />
            Add New Income
          </h2>
          
          <div className="flex items-center gap-4">
            <Input
              className="flex-1 text-lg h-[56px] rounded-2xl"
              size="large"
              value={total}
              placeholder="Enter amount..."
              onChange={(e) => setTotal(e.target.value)}
              prefix={<span className="text-slate-400 mr-1">Rs.</span>}
              onPressEnter={handleSubmit}
            />
            <button
              className="btn-pill btn-gradient-cyan px-8 h-[56px] flex items-center justify-center gap-2 m-0"
              onClick={handleSubmit}
            >
              <PlusOutlined />
              Add
            </button>
          </div>
        </div>
      </div>

      {/* Transactions Section */}
      <div className="w-full max-w-4xl flex-1 flex flex-col">
        <div className="flex items-center justify-between mb-6 px-2">
          <h2 className="text-3xl font-bold text-white flex items-center gap-3 animate-slide-in-left">
            <span className="w-1 h-8 bg-gradient-to-b from-cyan-400 to-purple-500 rounded-full"></span>
            Your Transactions
          </h2>
          <div className="text-slate-400 font-semibold">
            {incomes.length} {incomes.length === 1 ? 'entry' : 'entries'}
          </div>
        </div>
        
        {loading && <LoadingSpinner />}
        
        {!loading && incomes.length === 0 && (
          <EmptyState message={MESSAGES.NO_ENTRIES} />
        )}
        
        <div className="grid gap-4 overflow-auto pr-2" style={{ maxHeight: '500px' }}>
          {!loading &&
            incomes.map((income: IncomeWithExpenses, index: number) => (
              <div
                key={income.id}
                className="
                  card-modern p-5
                  animate-slide-up
                  group relative
                "
                style={{
                  animationDelay: `${index * 0.1}s`,
                  animationFillMode: 'both',
                }}
              >
                <div className="flex items-center gap-6 ml-4">
                  {/* Income Amount */}
                  <div className="flex-1">
                    <p className="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-1">
                      Total Income
                    </p>
                    <p className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-green-500 bg-clip-text text-transparent">
                      Rs.{(Number(income.item?.title) || 0).toLocaleString()}
                    </p>
                  </div>

                  {/* Expenses */}
                  <div className="flex-1 text-center">
                    <p className="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-1">
                      Spent
                    </p>
                    <p className="text-2xl font-bold text-red-400">
                      Rs.{(Number(income.exp) || 0).toLocaleString()}
                    </p>
                  </div>

                  {/* Remaining */}
                  <div className="flex-1 text-center">
                    <p className="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-1">
                      Remaining
                    </p>
                    <p className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                      Rs.{( (Number(income.item?.title) || 0) - (Number(income.exp) || 0) ).toLocaleString()}
                    </p>
                  </div>

                  {/* Action Button */}
                  <button
                    className="
                      btn-pill btn-gradient-purple
                      px-6 py-3
                      flex items-center gap-2
                      text-sm
                      whitespace-nowrap
                    "
                    onClick={() => navigation(ROUTES.EXPENSE(income.id))}
                  >
                    Details
                    <ArrowRightOutlined />
                  </button>
                </div>
              </div>
            ))}
        </div>
      </div>
      
      {/* Fixed bottom button container */}
      {/* <div className="fixed bottom-0 left-0 w-full p-8 flex justify-center bg-gradient-to-t from-[#0a0e27] via-[#0a0e27]/80 to-transparent z-20 pointer-events-none">
        <button 
          onClick={() => navigation(ROUTES.RECORDS)} 
          className="
            btn-pill btn-gradient-orange 
            px-20 h-[64px] 
            flex items-center justify-center 
            font-black text-lg uppercase tracking-widest
            shadow-[0_0_30px_rgba(245,158,11,0.3)]
            hover:shadow-[0_0_50px_rgba(245,158,11,0.5)]
            pointer-events-auto
            transition-all duration-300
          "
        >
          View All Records
        </button>
      </div> */}
      
      {/* Spacer to prevent content from staying hidden behind the fixed button */}
      <div className="h-32 w-full flex-shrink-0"></div>
    </PageLayout>
  );
};

export default TotalIncomes;
