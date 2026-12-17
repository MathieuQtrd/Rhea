import { Navigate } from "react-router-dom"
import { useSelector } from "react-redux"

function ProtectedRoute ({children}) {
    const { user, token } = useSelector((state) => state.auth)

    // const { isAuthenticated } = useAuth()
    if(!user || !token) {
        return <Navigate to="/login" />
    }
    return children
}

export default ProtectedRoute