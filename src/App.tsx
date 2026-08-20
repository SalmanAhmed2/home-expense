import { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";
import { getCount } from "./utils/totalEntries";
import { getReviews } from "./utils/review";
import { useOnlineStatus } from "./hooks";
import Expenses from "./pages/Expenses";
import Create from "./pages/Create";
import Records from "./pages/Records";
import LoginPage from "./pages/Login";
import TotalIncomes from "./pages/TotalIncomes";

const App = () => {
  const isOnline = useOnlineStatus();

  useEffect(() => {
    // Fetch initial counts
    getCount();
    
    // Fetch reviews when online
    if (isOnline) {
      getReviews().then((result: any) => {
        if (result?.length) {
          const reviewData = result.map((item: any) => ({
            bage: item?.bage,
            bcode: item?.bcode,
            bcustomer: item?.bcustomer,
            bgender: item?.bgender,
            brating: item?.brating,
            brm: item?.brm,
          }));
          console.log('Reviews:', reviewData);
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
        <Route path="/records" element={<Records />} />
      </Routes>
    </Router>
  );
};

export default App;
