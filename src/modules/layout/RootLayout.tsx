import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { AlertProvider } from '../../shared/alerts/AlertContext'
import AlertToaster from '../../shared/alerts/AlertToaster'

function RootLayout() {
  const [productsOpen, setProductsOpen] = useState(false)

  return (
    <AlertProvider>
      <div className="min-h-screen grid grid-cols-[240px_1fr] grid-rows-[56px_1fr]">
        {/* Sidebar */}
        <aside className="row-span-2 bg-white border-r border-gray-200">
          <div className="h-14 flex items-center px-4 border-b">
            <Link to="/" className="font-semibold text-gray-800">
              CBS Money Market
            </Link>
          </div>

          <nav className="p-2 space-y-1">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `block px-3 py-2 rounded-md ${
                  isActive ? 'bg-gray-100 font-medium' : 'hover:bg-gray-50'
                }`
              }
            >
              Dashboard
            </NavLink>
            <NavLink
              to="/customers"
              className={({ isActive }) =>
                `block px-3 py-2 rounded-md ${
                  isActive ? 'bg-gray-100 font-medium' : 'hover:bg-gray-50'
                }`
              }
            >
              Customers
            </NavLink>

            {/* Products Dropdown */}
            <div className="relative">
              <button
                onClick={() => setProductsOpen((v) => !v)}
                className="flex w-full items-center justify-between px-3 py-2 rounded-md hover:bg-gray-50 text-left"
              >
                <span>Products</span>
                <svg
                  className={`h-4 w-4 transition-transform ${
                    productsOpen ? 'rotate-180' : ''
                  }`}
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.24 4.5a.75.75 0 01-1.08 0l-4.24-4.5a.75.75 0 01.02-1.06z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
              <div
                className={`ml-3 mt-1 space-y-1 overflow-hidden transition-all ${
                  productsOpen ? 'max-h-40' : 'max-h-0'
                }`}
              >
                <NavLink
                  to="/products"
                  className={({ isActive }) =>
                    `block px-3 py-2 rounded-md ${
                      isActive ? 'bg-gray-100 font-medium' : 'hover:bg-gray-50'
                    }`
                  }
                >
                  Products
                </NavLink>
                <NavLink
                  to="/sub-products"
                  className={({ isActive }) =>
                    `block px-3 py-2 rounded-md ${
                      isActive ? 'bg-gray-100 font-medium' : 'hover:bg-gray-50'
                    }`
                  }
                >
                  Sub Products
                </NavLink>
              </div>
            </div>

            <NavLink
              to="/accounts"
              className={({ isActive }) =>
                `block px-3 py-2 rounded-md ${
                  isActive ? 'bg-gray-100 font-medium' : 'hover:bg-gray-50'
                }`
              }
            >
              Accounts
            </NavLink>
            <NavLink
              to="/office-accounts"
              className={({ isActive }) =>
                `block px-3 py-2 rounded-md ${
                  isActive ? 'bg-gray-100 font-medium' : 'hover:bg-gray-50'
                }`
              }
            >
              Office Accounts
            </NavLink>
            <NavLink
              to="/transactions"
              className={({ isActive }) =>
                `block px-3 py-2 rounded-md ${
                  isActive ? 'bg-gray-100 font-medium' : 'hover:bg-gray-50'
                }`
              }
            >
              Transactions
            </NavLink>
          </nav>
        </aside>

        {/* Header */}
        <header className="col-start-2 h-14 bg-white border-b border-gray-200 flex items-center justify-between px-4">
          <div className="text-sm text-gray-500">
            Prototype Core Banking Solution - Money Market
          </div>
          <div className="flex items-center gap-6 text-sm">
            <span className="text-gray-600">User</span>
          </div>
        </header>

        {/* Main Content */}
        <main className="col-start-2 p-4">
          <Outlet />
        </main>
        <AlertToaster />
      </div>
    </AlertProvider>
  )
}

export default RootLayout
