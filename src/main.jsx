import "./index.css"
import App from "./App.jsx"
import { createRoot } from "react-dom/client"
import { AuthProvider } from "./context/AuthContext.jsx"
import { PostProvider } from "./context/PostContext.jsx"
import { BrowserRouter as Router } from "react-router-dom"
import { QueryClientProvider, QueryClient } from "@tanstack/react-query"
import { ReactQueryDevtools } from "@tanstack/react-query-devtools"

const queryClient = new QueryClient()

createRoot(document.getElementById("root")).render(
  <Router>
    <AuthProvider>
      <QueryClientProvider client={queryClient}>
        <App />
        <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
    </AuthProvider>
  </Router>
)
