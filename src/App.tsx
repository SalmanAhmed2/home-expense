import { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  // useNavigate,
} from "react-router-dom";
import { message } from "antd";
import { getCount, updateCount } from "./utils/totalEntries";
import { clearReviews, getReviews } from "./utils/review";
import Expenses from "./pages/Expenses";
import Create from "./pages/Create";
import ProtectedRoute from "./Auth/ProtectedRoute";
import HomePage from "./pages/Home";
import Records from "./pages/Records";
import LoginPage from "./pages/Login";

const App = () => {
  const [counts, setCounts] = useState(0);
  // const navigation = useNavigate();
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);

  const handleOnlineStatusChange = () => {
    setIsOnline(navigator.onLine);
  };

  async function fetchData(dat: any) {
    const userData: any = localStorage.getItem("token");
    const credition = JSON.parse(userData);
    var myHeaders = new Headers();
    myHeaders.append("Authorization", `Bearer ${credition}`);
    var requestOptions: any = {
      method: "POST",
      headers: myHeaders,
      body: JSON.stringify(dat),
      redirect: "follow",
    };
    try {
      const response = await fetch(
        "https://dibv1.survit.io/api/insert_data.php",
        requestOptions
      );
      const data = await response.json();

      if (response?.status === 200) {
        if (data?.response?.msg === "Inserted Successfully") {
          await updateCount(dat?.length + counts);
          clearReviews();
        } else if (data?.response?.msg === "Not Inserted") {
          if (isOnline && dat?.length) {
            message.warning("Session Expired. Please Log In Again.");
            localStorage.clear();
          }
        }
      }
    } catch (error) {
      console.log(error);
    }
  }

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
          fetchData(dat);
        }
      });
    }
  }, [isOnline]);
  return (
    <Router>
      <Routes>
        <Route path="/expenses" element={<Expenses />} />
        <Route path="/create" element={<Create />} />
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/"
          element={
            <ProtectedRoute children={<HomePage isOnline={isOnline} />} />
          }
        />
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
