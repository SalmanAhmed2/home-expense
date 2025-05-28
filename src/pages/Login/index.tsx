import { useState } from "react";
import { Formik } from "formik";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";
import { Form, Input, Button, Card, message } from "antd";
import axios from "axios";

import SymmertyLogo from "/symmetry-logo.png";
import "./style.css";

const LoginForm = () => {
  const [loading, setLoading] = useState(false);
  const navigation = useNavigate();
  const initialValues = {
    username: "",
    password: "",
  };

  const validationSchema = Yup.object().shape({
    username: Yup.string().required("Username is required"),
    password: Yup.string().required("Password is required"),
  });

  const handleSubmit = async (values: any) => {
    setLoading(true);
    const formdata = new FormData();
    formdata.append("svusrnm", values?.username);
    formdata.append("svpsswrd", values?.password);
    const res = await axios.post(
      `https://dibv1.survit.io/api/login_verification.php`,
      formdata
    );

    if (res?.data?.length) {
      const token = res?.data[0]?.btoken;
      localStorage.setItem("token", JSON?.stringify(token));
      navigation("/");
    } else {
      setLoading(false);
      message.error("Unauthorized!");
    }
  };

  return (
    <div className="p-12 h-screen  w-full bg-white">
      <Card
        bordered={false}
        style={{ boxShadow: "none" }}
        className="shadow-none py-12 h-full md:mx-12"
      >
        <img src={SymmertyLogo} width={200} />
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({
            values,
            errors,
            touched,
            handleChange,
            handleBlur,
            handleSubmit,
            isSubmitting,
          }) => (
            <Form
              layout="vertical"
              onFinish={handleSubmit}
              className="md:w-1/3 sm:w-1/2"
              // style={{ maxWidth: "300px", margin: "20px auto" }}
            >
              <Form.Item
                label="Username"
                validateStatus={
                  errors.username && touched.username ? "error" : ""
                }
                help={
                  errors.username && touched.username ? errors.username : ""
                }
              >
                <Input
                  className="custom-input"
                  name="username"
                  value={values.username}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
              </Form.Item>
              <Form.Item
                label="Password"
                validateStatus={
                  errors.password && touched.password ? "error" : ""
                }
                help={
                  errors.password && touched.password ? errors.password : ""
                }
              >
                <Input.Password
                  className="custom-input"
                  name="password"
                  value={values.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
              </Form.Item>
              <span className="my-8 items-center justify-center flex w-full">
                <Button
                  loading={loading}
                  className="loginBtn w-full"
                  type="primary"
                  htmlType="submit"
                  disabled={isSubmitting}
                >
                  Login
                </Button>
              </span>
            </Form>
          )}
        </Formik>
      </Card>
    </div>
  );
};

export default LoginForm;
