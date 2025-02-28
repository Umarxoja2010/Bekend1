import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import ErrorPage from './Pages/ErrorPage';
import HomePage from './Pages/HomePage';
import RegisterPage from './Pages/RegisterPage';
import LoginPage from './Pages/LoginPage';
import UserPage from './Pages/UserPage';
import AdminPage from './Pages/AdminPage';
const myrouter=createBrowserRouter([{
  element:<App/>,
  path:'/',
errorElement:<ErrorPage/>,
children:[
  {
  path:"/",
  element:<HomePage/>
},
{
  path:"/register",
  element:<RegisterPage/>
},
{
  path:"/login",
  element:<LoginPage/>
},
{
  path:"/users",
  element:<UserPage/>
},
{
  path:"/admin/:userID",
  element:<AdminPage/>
}
]
}])
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
<RouterProvider router={myrouter} />
  </React.StrictMode>
);

