import { useState, useEffect } from 'react';
import { ref, get, child, push } from 'firebase/database';
import { database } from '../firebase';
import { Income, IncomeWithExpenses } from '../types';

export const useIncomeData = () => {
    const [incomes, setIncomes] = useState<IncomeWithExpenses[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchIncomes = async () => {
        try {
            setLoading(true);
            setError(null);
            const snapshot = await get(child(ref(database), 'total'));

            if (snapshot.exists()) {
                const data = snapshot.val();
                const arr: IncomeWithExpenses[] = [];

                Object.keys(data).forEach((key, index) => {
                    const incomeData: Income = Object.values(data)[index] as Income;

                    const expenses = incomeData.expense
                        ? Object.values(incomeData.expense)
                        : [{ cost: 0 }];

                    const totalCosts = expenses
                        .map((expense) => expense.cost)
                        .reduce((acc, cost) => acc + cost, 0);

                    arr.push({
                        exp: totalCosts,
                        id: key,
                        title: incomeData.title,
                        item: Object.values(data)[index] as Income,
                    });
                });

                setIncomes(arr);
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to fetch incomes');
            console.error('Error fetching incomes:', err);
        } finally {
            setLoading(false);
        }
    };

    const addIncome = async (title: string) => {
        try {
            setLoading(true);
            await push(ref(database, 'total'), { title });
            await fetchIncomes();
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to add income');
            console.error('Error adding income:', err);
            return false;
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchIncomes();
    }, []);

    return { incomes, loading, error, fetchIncomes, addIncome };
};
