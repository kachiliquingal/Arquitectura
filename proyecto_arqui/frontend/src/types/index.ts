export interface User {
    id: number;
    name: string;
    email: string;
    role: 'ADMIN' | 'STUDENT';
  }
  
  export interface Loan {
    loanId: number;
    equipment: string;
    quantity: number;
    loanDate: string;
    returnDate: string | null;
    status: 'ACTIVE' | 'RETURNED';
    email?: string; 
  }