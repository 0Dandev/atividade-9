import React from 'react'
import ReactDOM from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css';

import { createBrowserRouter, RouterProvider } from 'react-router-dom';

// 1. Importando as duas páginas
import Home from './pages/Home.jsx';
import Produto from './pages/Produto.jsx'; // <--- NOVO

// 2. Definindo as rotas
const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/produto/:id",
    element: <Produto />, // <--- ATUALIZADO
  }
]);

// 3. Renderizando
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)