import { NavLink } from 'react-router-dom'
import menuheader from '../assets/menuheader'
import { useContext } from "react"
import { BudgetContext } from "../contexts/BudgetContext"

export default function AppHeader() {

    const { budgetMode, setBudgetMode } = useContext(BudgetContext)

    return (
        <header id='bg_header' className='d-flex justify-content-between align-items-center '>
            <h1 className='indie-flower-regular px-4 pt-2 text_confident'>Sumba Teka</h1>
            <input className='ms-auto' type="checkbox" value={budgetMode} onChange={(e) => setBudgetMode(e.target.checked)} /> <div className='text_confident pacifico-regular mx-2'>Modalità Budget</div>
            <nav>
                {
                    menuheader.map(item => (
                        <NavLink className='mx-3 pacifico-regular d-inline text_confident' key={item.id} to={item.path}>{item.text}</NavLink>
                    ))
                }
            </nav>
        </header>
    )
}