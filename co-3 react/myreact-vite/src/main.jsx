import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
//import ReduxDemo from './ReduxDemo'
import MaterialUIDemo from './MaterialUIDemo'
//import StateObjectDemo from './StateObjectDemo.jsx'
//import ListRender from './ListRender.jsx'
//import TimerDemo from './TimerDemo.jsx'
//import Form from './Form.jsx'
//import ReactRouterDemo from './ReactRouterDemo.jsx'
//import ChildToParentState from './ChildToParentState.jsx'
//import ReusableComponents from './ReusableComponents.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MaterialUIDemo/>
  </StrictMode>
)
