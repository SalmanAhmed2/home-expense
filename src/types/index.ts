// Data Models
export interface Expense {
  id: string;
  title: string;
  cost: number;
  date: string;
}

export interface Income {
  id: string;
  title: string;
  expense?: Record<string, Expense>;
}

export interface IncomeWithExpenses extends Income {
  exp: number;
  item: Income;
}

// Form Values
export interface ExpenseFormValues {
  title: string;
  cost: number;
  date: string;
}

export interface LoginFormValues {
  email: string;
  password: string;
}

// Component Props
export interface StatCardProps {
  label: string;
  amount: number;
  variant: 'income' | 'expense' | 'remaining';
  className?: string;
}

export interface NavigationButton {
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
  className?: string;
}

export interface NavigationButtonsProps {
  buttons: NavigationButton[];
}

export interface PageLayoutProps {
  children: React.ReactNode;
  className?: string;
}

export interface LogoProps {
  height?: number;
  width?: number;
  className?: string;
}

export interface EmptyStateProps {
  message: string;
  icon?: React.ReactNode;
}

export interface LoadingSpinnerProps {
  size?: 'small' | 'default' | 'large';
  fullScreen?: boolean;
}
