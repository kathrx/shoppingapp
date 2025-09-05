import './index.css'
import Shop from './pages/shop/Shop'
import Cart from './pages/cart/Cart'
import Navbar from './components/Navbar'
import Checkout from './pages/checkout/Checkout'
import Login from './pages/login/Login'
import { ShopContextProvider } from './context/ShopContext'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

const router = createBrowserRouter([
    {
        path: '/',
        element: (
            <ShopContextProvider>
                <Navbar />
            </ShopContextProvider>
        ),
        children: [
            {
                path: '/',
                element: <Shop />,
            },
            {
                path: '/Cart',
                element: <Cart />,
            },
            {
                path: '/checkout',
                element: <Checkout />
            },
            {
                path: '/Login',
                element: <Login />
            }
        ]
    },
])

function App() {
    return (
        <>
            <RouterProvider router={router} />
        </>
    )
}

export default App
