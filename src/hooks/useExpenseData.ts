import { useState, useEffect } from 'react';
import { ref, get, child, push } from 'firebase/database';
import { database } from '../firebase';
import { Expense, ExpenseFormValues } from '../types';

export const useExpenseData = (incomeId?: string) => {
    const [expenses, setExpenses] = useState<Expense[]>([]);
    const [totalIncome, setTotalIncome] = useState('');
    const [totalExpenses, setTotalExpenses] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchExpenses = async () => {
        if (!incomeId) return;

        try {
            setLoading(true);
            setError(null);

            // Fetch total income
            const incomeSnapshot = await get(child(ref(database), `total/${incomeId}`));
            if (incomeSnapshot.exists()) {
                setTotalIncome(incomeSnapshot.val()?.title || '');
            }

            // Fetch expenses
            const expenseSnapshot = await get(child(ref(database), `total/${incomeId}/expense`));
            if (expenseSnapshot.exists()) {
                const data = expenseSnapshot.val();
                const expenseList = Object.entries(data).map(([id, item]: [string, any]) => ({
                    id,
                    ...item,
                }));

                setExpenses(expenseList);

                const total = expenseList
                    .map((item) => item.cost)
                    .reduce((acc, cost) => acc + cost, 0);
                setTotalExpenses(total);
            } else {
                setExpenses([]);
                setTotalExpenses(0);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to fetch expenses');
            console.error('Error fetching expenses:', err);
        } finally {
            setLoading(false);
        }
    };

    const addExpense = async (values: ExpenseFormValues) => {
        if (!incomeId) return false;

        try {
            setLoading(true);
            await push(ref(database, `total/${incomeId}/expense`), values);
            await fetchExpenses();
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to add expense');
            console.error('Error adding expense:', err);
            return false;
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (incomeId) {
            fetchExpenses();
        }
    }, [incomeId]);

    return {
        expenses,
        totalIncome,
        totalExpenses,
        loading,
        error,
        fetchExpenses,
        addExpense,
    };
};
