import { useState } from "react";
import { Formik } from "formik";
import * as Yup from "yup";
import { Form, Input, Button, Card, message } from "antd";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase";
import { Logo } from "../../components/common";
import { LoginFormValues } from "../../types";
import "./style.css";

const LoginForm = () => {
  const [loading, setLoading] = useState(false);

  const initialValues: LoginFormValues = {
    email: "",
    password: "",
  };

  const validationSchema = Yup.object().shape({
    email: Yup.string().email("Invalid email").required("Email is required"),
    password: Yup.string().required("Password is required"),
  });

  const handleSubmit = async (values: LoginFormValues) => {
    setLoading(true);
    try {
      const response = await signInWithEmailAndPassword(
        auth,
        values.email,
        values.password
      );
      console.log("Login successful:", response);
      message.success("Login successful!");
    } catch (error) {
      console.error("Login error:", error);
      message.error("Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-12 h-screen w-full bg-white">
      <Card
        bordered={false}
        style={{ boxShadow: "none" }}
        className="shadow-none py-12 h-full md:mx-12"
      >
        <Logo className="h-auto" />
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
            >
              <Form.Item
                label="Email"
                validateStatus={errors.email && touched.email ? "error" : ""}
                help={errors.email && touched.email ? errors.email : ""}
              >
                <Input
                  className="custom-input"
                  name="email"
                  value={values.email}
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
