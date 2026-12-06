import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import Images from './components/Images.tsx'
import Videos from './components/Videos.tsx'
import Other from './components/Other.tsx'
import View from './components/View.tsx'

import {
    BrowserRouter as Router,
    Routes,
    Route,
   /* Link,
    useNavigate,
    Outlet,*/
} from "react-router-dom";

createRoot(document.getElementById('root')!).render(

  <StrictMode>
  <Router>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/images" element={<Images/>}/>
        <Route path="/video" element={<Videos/>}/>
        <Route path="/other" element={<Other/>}/>
        <Route path="/view" element={<View/>}/>
        <Route path="*" element={<App/>}/>

      </Routes>
  </Router>
  </StrictMode>
)
