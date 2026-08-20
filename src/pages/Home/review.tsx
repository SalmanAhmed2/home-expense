import { useState, useEffect } from "react";
import { Button, Radio, Select, message } from "antd";
import Lottie from "lottie-react";
import happy from "../../assets/emojis/happy.json";
import neutral from "../../assets/emojis/neutral.json";
import unhappy from "../../assets/emojis/unhappy.json";
import { addReview } from "../../utils/review";
import BankLogo from "/summit-logo.png";
import WebcamFaceDetection from "../../Componenets/WebcamDetection";
import { getCount, updateCount } from "../../utils/totalEntries";

interface ReviewPropos {
  isOnline: boolean;
  loading: boolean;
  setLoading: any;
  data: any;
  setIsSubmit: any;
  ageGender: {
    age: number;
    gender: string;
  };
  setAgeGender: (ageGender: { age: number; gender: string }) => void;
  // setDetecting: any;
}

const Review: React.FC<ReviewPropos> = ({
  loading,
  setLoading,
  data,
  ageGender,
  setAgeGender,
  setIsSubmit,
  isOnline,
  // setDetecting,
}) => {
  const [counts, setCounts] = useState(0);
  const [bmName, setBmName] = useState({ bcode: "", rm: "" });
  const [isCustomer, setIsCustomer] = useState("");
  const [rate, setRate] = useState("");
  const handleSubmit = async () => {
    if (rate === "") {
      message.error("Please select experience!");
    } else if (bmName?.bcode === "" && bmName?.rm === "") {
      message.error("Please select branch manager name!");
    } else if (isCustomer === "") {
      message.error("Please confirm you are customer or not!");
    } else if (ageGender?.age === 0 && ageGender?.gender === "") {
      message.error("Can not detect face!");
    } else {
      setLoading(true);
      const review = {
        bcode: bmName?.bcode,
        brating: rate,
        bcustomer: isCustomer,
        bgender: ageGender?.gender,
        bage: `${Math.floor(ageGender?.age)} Years`,
        brm: bmName?.rm,
      };
      if (isOnline) {
        const arr = [];
        arr.push(review);
        const userData: any = localStorage.getItem("token");
        const credition = JSON.parse(userData);
        var myHeaders = new Headers();
        myHeaders.append("Authorization", `Bearer ${credition}`);
        var requestOptions: any = {
          method: "POST",
          headers: myHeaders,
          body: JSON.stringify(arr),
          redirect: "follow",
        };

        const response = await fetch(
          "https://dibv1.survit.io/api/insert_data.php",
          requestOptions
        );
        const data = await response.json();

        if (response?.status === 200) {
          if (data?.response?.msg === "Inserted Successfully") {
            await updateCount(1 + counts);
            setBmName({ bcode: "", rm: "" });
            setRate("");
            setIsCustomer("");
            setAgeGender({ age: 0, gender: "" });
            setIsSubmit(true);
            setLoading(false);
            setTimeout(() => {
              setIsSubmit(false);
              // window.location.reload()
            }, 5000);
          } else {
            message.error("Can not detect face!");
          }
        }
      } else {
        addReview(
          review,
          setLoading,
          setBmName,
          setIsCustomer,
          setAgeGender,
          setRate,
          setIsSubmit
        );
      }
      setLoading(false);
    }
  };
  const handleRadioChange = (e: any) => {
    setIsCustomer(e.target.value);
  };
  const handleChange = (_: any, datas: any) => {
    setBmName(datas?.all);
  };
  const getCounts = async () => {
    const counts: any = await getCount();
    setCounts(counts[0]?.count || 0);
  };
  useEffect(() => {
    getCounts();
  }, []);
  return (
    <div className="h-screen w-full flex flex-col items-center justify-center text-center">
      <img src={BankLogo} height={70} width={300} />
      <h1 className="text-[#7b7777] sm:my-8 xs:my-4 xxs:my-2  text-2xl font-bold">
        Please rate your experience
      </h1>
      <div className="flex items-center justify-evenly sm:flex-row xs:flex-col xxs:flex-col sm:my-8 xs:my-4 xxs:my-4 w-full">
        <div
          className={`md:mx-8 py-2 md:px-6 sm:px-2 ${
            rate === "3" ? "shadow-md rounded-xl bg-[#f3fff8]" : ""
          }`}
          onClick={() => setRate("3")}
        >
          <Lottie
            style={{ width: 100, height: 100 }}
            animationData={happy}
            loop={true}
          />
          <p className="font-bold">Happy</p>
        </div>
        <div
          className={`md:mx-8 py-2 md:px-6 sm:px-2 ${
            rate === "2" ? "shadow-md rounded-xl bg-[#fffdee]" : ""
          }`}
          onClick={() => setRate("2")}
        >
          <Lottie
            style={{ width: 100, height: 100 }}
            animationData={neutral}
            loop={true}
          />
          <p className="font-bold">Neutral</p>
        </div>
        <div
          className={`md:mx-8 py-2 md:px-6 sm:px-2 ${
            rate === "1" ? "shadow-md rounded-xl bg-[#fff9ed]" : ""
          }`}
          onClick={() => setRate("1")}
        >
          <Lottie
            style={{ width: 100, height: 100 }}
            animationData={unhappy}
            loop={true}
          />
          <p className="font-bold">Unhappy</p>
        </div>
      </div>
      <div className="sm:my-8 xs:my-4 xxs:my-2 ">
        <div>
          <h2 className="text-[#7b7777] my-2 text-xl font-semibold">
            Are you a customer?
          </h2>
          <div>
            <Radio.Group
              className="radioBtns"
              onChange={handleRadioChange}
              value={isCustomer}
            >
              <Radio className="text-[#7b7777]" value="yes">
                Yes
              </Radio>
              <Radio className="text-[#7b7777]" value="no">
                No
              </Radio>
            </Radio.Group>
          </div>
        </div>
      </div>
      <div className="my-8">
        <Select
          options={data}
          style={{ width: 200 }}
          placeholder="Select an option"
          onChange={handleChange}
        />
      </div>
      <Button loading={loading} className="submitBtn" onClick={handleSubmit}>
        Submit
      </Button>
      <WebcamFaceDetection
        // detecting={detecting}
        // setDetecting={setDetecting}
        // ageGender={ageGender}
        setAgeGender={setAgeGender}
      />
    </div>
  );
};

export default Review;
