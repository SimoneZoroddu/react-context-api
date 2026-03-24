import { BrowserRouter, Route, Routes } from "react-router-dom"



import DefaultLayout from "./layout/DefaultLayout"
import HomePage from "./pages/HomePage"
import Prodotti from "./pages/Prodotti"
import ChiSiamo from "./pages/ChiSiamo"
import SingleProduct from "./pages/SingleProduct"
import {BudgetProvider} from './contexts/BudgetContext'


function App() {



  return (
    <>
      <BudgetProvider >
        <BrowserRouter>
          <Routes>
            <Route element={<DefaultLayout />} >
              <Route index element={<HomePage />} />
              <Route path="/prodotti" element={<Prodotti />} />
              <Route path="/chisiamo" element={<ChiSiamo />} />
              <Route path="/prodotti/:id" element={<SingleProduct />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </BudgetProvider>
    </>
  )
}

export default App