import { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  // useNavigate,
} from "react-router-dom";
import { getCount } from "./utils/totalEntries";
import { getReviews } from "./utils/review";
import Expenses from "./pages/Expenses";
import Create from "./pages/Create";
import ProtectedRoute from "./Auth/ProtectedRoute";
// import HomePage from "./pages/Home";
import Records from "./pages/Records";
import LoginPage from "./pages/Login";
import TotalIncomes from "./pages/TotalIncomes";

const App = () => {
  const [counts, setCounts] = useState(0);
  console.log(counts);

  // const navigation = useNavigate();
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);

  const handleOnlineStatusChange = () => {
    setIsOnline(navigator.onLine);
  };

  useEffect(() => {
    // Add event listeners to track changes in online status
    addEventListener("online", handleOnlineStatusChange);
    addEventListener("offline", handleOnlineStatusChange);

    // Clean up the event listeners when the component unmounts
    return () => {
      removeEventListener("online", handleOnlineStatusChange);
      removeEventListener("offline", handleOnlineStatusChange);
    };
  }, []);

  const getCounts = async () => {
    const counts: any = await getCount();
    setCounts(counts[0]?.count || 0);
  };
  useEffect(() => {
    getCounts();
    if (isOnline) {
      getReviews().then((result: any) => {
        if (result?.length) {
          const dat = result?.map((item: any) => ({
            bage: item?.bage,
            bcode: item?.bcode,
            bcustomer: item?.bcustomer,
            bgender: item?.bgender,
            brating: item?.brating,
            brm: item?.brm,
          }));
          console.log(dat);
        }
      });
    }
  }, [isOnline]);
  return (
    <Router>
      <Routes>
        <Route path="/expense/:id" element={<Expenses />} />
        <Route path="/create/:id" element={<Create />} />
        <Route path="/" element={<TotalIncomes />} />
        <Route path="/login" element={<LoginPage />} />
        {/* <Route
          path="/"
          element={
            <ProtectedRoute children={<HomePage isOnline={isOnline} />} />
          }
        /> */}
        <Route
          path="/records"
          element={
            <ProtectedRoute children={<Records isOnline={isOnline} />} />
          }
        />
      </Routes>
    </Router>
  );
};

export default App;
