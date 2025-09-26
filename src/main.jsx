
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import CartState from './context/CartState.jsx'
import UserState from './context/UserState.jsx'
import SearchState from './context/SeachState.jsx'
import BuyNowState from './context/BuyNowState.jsx'

createRoot(document.getElementById('root')).render(
 
    <UserState>
     <CartState>
        <SearchState>
            <BuyNowState>
        <App />
        </BuyNowState>
        </SearchState>
    </CartState>
    </UserState>
   
    
)
