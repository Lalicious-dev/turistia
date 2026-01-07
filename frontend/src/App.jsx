import { Navigate, Route, Routes } from "react-router";
import HomePage from "./pages/HomePage.jsx";
import SignUpPage from "./pages/SignUpPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import { Toaster } from "react-hot-toast";
import PageLoader from "./components/PageLoader.jsx";
import useAuthUser from "./hooks/useAuthUser.js";
import { useThemeStore } from "./store/useThemeStore.js";
import Layout from "./components/Layout.jsx";


const App = () => {
    const { isLoading, authUser } = useAuthUser();
    const { theme } = useThemeStore();
    const isAuthenticated = Boolean(authUser);

    if (isLoading) return <PageLoader />;


    return (<div className="h-screen" data-theme={theme}>

        <Routes>
            <Route
                path="/"
                element={
                    isAuthenticated ? (                        
                        <Layout showSidebar={true}>
                            <HomePage />
                        </Layout>
                    ) : (
                        <Navigate to={!isAuthenticated ? "/login" : "/"} />
                    )
                }
            />
            <Route
                path="/signup"
                element={
                    !isAuthenticated ? <SignUpPage /> : <Navigate to="/" />
                }
            />
            <Route
                path="/login"
                element={
                    !isAuthenticated ? <LoginPage /> : <Navigate to="/" />
                }
            />
            
        </Routes>

        <Toaster />
    </div>
    );

};

export default App;