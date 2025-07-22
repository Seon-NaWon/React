import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
// 리엑트에서 라우터 기능을 사용할 수 있게끔 허용해주는 역할 
import {BrowserRouter} from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  // App이라는 컴포넌트에서 router 기능을 사용할 수 있게끔 허용하겠습니다.
 <BrowserRouter>
        <App />
 </BrowserRouter>
    
 
)
