// Route paths
export const ROUTES = {
    HOME: '/',
    LOGIN: '/login',
    RECORDS: '/records',
    EXPENSE: (id: string) => `/expense/${id}`,
    CREATE: (id: string) => `/create/${id}`,
} as const;

// Color variants for stat cards
export const STAT_CARD_COLORS = {
    income: {
        bg: 'bg-green-300',
        text: 'text-green-800',
    },
    expense: {
        bg: 'bg-blue-300',
        text: 'text-blue-800',
    },
    remaining: {
        bg: 'bg-red-300',
        text: 'text-red-800',
    },
} as const;

// Messages
export const MESSAGES = {
    NO_ENTRIES: 'No entries found!',
    PLEASE_ADD_INCOME: 'Please add income',
    RECORD_ADDED: 'Record added successfully!',
    DELETE_SUCCESS: 'Expense deleted successfully!',
    UNAUTHORIZED: 'Unauthorized!',
} as const;
