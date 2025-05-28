import React, { useState, useEffect } from "react";
import { Button, Card, Form, Input, Modal, Spin, message } from "antd";

import { useNavigate } from "react-router-dom";
import { LoadingOutlined } from "@ant-design/icons";

import SurvitLogo from "/surveit-logo.png";
import SymmertyLogo from "/symmetry-logo.png";

import "./style.css";
import { getData, replaceData } from "../../utils/IndexDB";
import Review from "./review";
import ThankYou from "./thanku";

interface HomePageProps {
  isOnline: boolean;
}

const HomePage: React.FC<HomePageProps> = ({ isOnline }) => {
  const [passModal, setPassModal] = useState(false);
  const navigation = useNavigate();
  const [isSubmit, setIsSubmit] = useState(false);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [ageGender, setAgeGender] = useState({ age: 0, gender: "" });
  console.log(ageGender, "===");

  const antIcon = (
    <LoadingOutlined style={{ fontSize: 40, color: "green" }} spin />
  );

  useEffect(() => {
    const userData: any = localStorage.getItem("token");
    if (userData === null) {
      navigation("/login");
    }
    async function fetchData() {
      var myHeaders = new Headers();
      const credition = JSON.parse(userData);
      myHeaders.append("Authorization", `Bearer ${credition}`);
      var requestOptions: any = {
        method: "POST",
        headers: myHeaders,
        redirect: "follow",
      };
      try {
        if (isOnline) {
          const response = await fetch(
            "https://dibv1.survit.io/api/branch_rm.php",
            requestOptions
          );
          const data = await response.json();
          if (data?.message === "Wrong authentication!") {
            message.warning("Session Expired. Please Log In Again.");
            localStorage.clear();
            navigation("/login");
          } else {
            await replaceData(data, "managerData", 1);
          }
        }

        await getData("managerData", 1).then((result: any) => {
          const options = result[0]?.map((item: any) => ({
            label: item?.rm,
            value: item?.rm,
            all: item,
          }));

          setData(options);
        });
      } catch (error) {
        console.error("Error fetching or storing data:", error);
      }
    }

    fetchData();
  }, []);

  return (
    <Spin indicator={antIcon} spinning={loading && ageGender?.gender === ""}>
      <div className="p-12 w-full bg-white">
        <Card
          style={{ boxShadow: "none" }}
          bordered={false}
          className="md:mx-12 rounded-2xl"
        >
          {isSubmit ? (
            <ThankYou />
          ) : (
            <Review
              isOnline={isOnline}
              // setDetecting={setDetecting}
              loading={loading}
              setLoading={setLoading}
              data={data}
              ageGender={ageGender}
              setAgeGender={setAgeGender}
              setIsSubmit={setIsSubmit}
            />
          )}

          <div className="w-full flex items-center my:4 md:flex-row sm:flex-col xs:flex-col  xxs:flex-col md:justify-between sm:justify-center xs:justify-center xxs:justify-center">
            <span className="flex">
              <img className="object-contain" src={SurvitLogo} width={120} />
              <button
                onClick={() => setPassModal(true)}
                title="Check records"
                className="w-12 h-12 border-none focus:outline-none "
              >
                {/* <SettingFilled style={{ fontSize: 20, color: "gray" }} /> */}
              </button>
            </span>

            <span className="flex items-center justify-center  md:flex-row sm:flex-col xs:flex-col xxs:flex-col">
              <span className="text-base">Powered by:</span>
              <img className="md:ml-2 " src={SymmertyLogo} width={120} />
            </span>
          </div>
        </Card>
      </div>
      <Modal open={passModal} footer={""} onCancel={() => setPassModal(false)}>
        <div>
          <Form
            name="password-form"
            onFinish={(e) => {
              setPassModal(false);
              setTimeout(() => {
                e?.password === "abc123" && navigation("/records");
              }, 500);
            }}
            labelCol={{ span: 24 }}
            wrapperCol={{ span: 24 }}
            className="p-4"
          >
            <Form.Item
              className="flex flex-col"
              label="Password"
              name="password"
            >
              <Input.Password
                className="w-full py-2 pl-6 pr-3 rounded border"
                placeholder="Enter your Password"
              />
            </Form.Item>

            <Form.Item wrapperCol={{ span: 24 }}>
              <Button
                style={{ background: "green", color: "white" }}
                type="primary"
                htmlType="submit"
                className="w-full"
              >
                Submit
              </Button>
            </Form.Item>
          </Form>
        </div>
      </Modal>
    </Spin>
  );
};
export default HomePage;
