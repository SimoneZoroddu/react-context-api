import { useState, createContext } from 'react'

export const BudgetContext = createContext()

export function BudgetProvider({children}){

    const [budgetMode, setBudgetMode] = useState("")
    // se uso null mi dice che non puo partire con null...

    return (
        <BudgetContext.Provider value={{budgetMode, setBudgetMode}} >
            {children}
        </BudgetContext.Provider>
    )
}