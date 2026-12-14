
import { useEffect } from "react";
import { Toaster } from "react-hot-toast";
import AppRoutes from "./routes";
import useAuthStore from "./helper/infostore";
import Server from "./service/Server";

const App: React.FC = () => {
  const setAuthenticated = useAuthStore(
    (state) => state.setAuthenticated
  );

  const setLoading = useAuthStore(
    (state) => state.setLoading
  );

  const isLoading = useAuthStore(
    (state) => state.isLoading
  );

  useEffect(() => {
    const initialiseAuth = async () => {
      try {
        await Server.userProfile();
        setAuthenticated(true);
      } catch (error) {
        console.error("Authentication initialization failed:", error);
        setAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };

    initialiseAuth();
  }, [setAuthenticated, setLoading]);

  return (
    <>
      <Toaster position="top-right" reverseOrder={false} />

      {isLoading ? (
        <div>Checking authentication...</div>
      ) : (
        <AppRoutes />
      )}
    </>
  );
};

export default App;
