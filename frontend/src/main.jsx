import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ToastProvider } from './context/ToastContext.jsx'
import { CartProvider } from './context/CartContext.jsx'
import { WishlistProvider } from './context/WishlistContext.jsx'
import { EnquiryProvider } from './context/EnquiryContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ToastProvider>
      <CartProvider>
        <WishlistProvider>
          <EnquiryProvider>
            <App />
          </EnquiryProvider>
        </WishlistProvider>
      </CartProvider>
    </ToastProvider>
  </StrictMode>,
)
