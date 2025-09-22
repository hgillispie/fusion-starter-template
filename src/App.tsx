import { createBrowserRouter, RouterProvider } from 'react-router-dom'

const router = createBrowserRouter([
  {
    path: '/',
    element: <div>Fusion Starter Template</div>
  }
])

function App() {
  return <RouterProvider router={router} />
}

export default App
