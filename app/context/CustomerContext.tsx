'use client';
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Customer } from '../types/customer';

// Define the context type
interface CustomerContextType {
  customers: Customer[];
  isLoading: boolean;
}

// Create and export the CustomerContext
export const CustomerContext = createContext<CustomerContextType>({
  customers: [],
  isLoading: true,
});

// Define the props type for CustomerProvider
type CustomerProviderProps = {
  children: ReactNode;
};

export function CustomerProvider({ children }: CustomerProviderProps ) {
  // Candidate will add state and data fetching logic here
// 1. Define the context type
const[customers, setCustomers] = useState<Customer[]>([]);
const[isLoading, setIsLoading] = useState<boolean>(true);

useEffect(() => {
  async function fetchCustomers() {
    try {
       const response = await fetch('http://localhost:7071/api/GetCustomerAccount');
      
      const data = await response.json();
      setCustomers(data);
    } catch (error) {
      console.error('Failed to fetch customers:', error);
    } finally {
      setIsLoading(false);
    }
  };
  fetchCustomers(); 

}, []);
  // The value that will be passed down to consuming components
  const value: CustomerContextType = {
    customers,
    isLoading,
  };
  

  return (
    <CustomerContext.Provider value={value}>
      {children}
    </CustomerContext.Provider>
  );
}