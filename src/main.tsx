import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import RootLayout from './modules/layout/RootLayout'
import CustomerPage from './modules/customers/CustomerPage'
import ProductPage from './modules/products/ProductPage'
import AccountPage from './modules/accounts/AccountPage'
import TransactionPage from './modules/transactions/TransactionPage'
import DashboardPage from './modules/dashboard/DashboardPage'
import SubProductPage from './modules/subproducts/SubProductPage'
import OfficeAccountPage from './modules/accounts/OfficeAccountPage'

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'customers', element: <CustomerPage /> },
      { path: 'products', element: <ProductPage /> },
      { path: 'accounts', element: <AccountPage /> },
      { path: 'sub-products', element: <SubProductPage /> },
      { path: 'office-accounts', element: <OfficeAccountPage /> },
      { path: 'transactions', element: <TransactionPage /> },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
