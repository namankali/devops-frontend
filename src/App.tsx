import { useEffect } from "react";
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
    let active = true;

    const initialiseAuth = async () => {
      try {
        await Server.userProfile();

        if (active) {
          setAuthenticated(true);
        }
      } catch (error) {
        console.error("Auth initialisation failed:", error);

        if (active) {
          setAuthenticated(false);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    initialiseAuth();

    return () => {
      active = false;
    };
  }, [setAuthenticated, setLoading]);

  if (isLoading) {
    return <div>Checking authentication...</div>;
  }

  return <AppRoutes />;
};

export default App;