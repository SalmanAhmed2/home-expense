import { useState } from "react";
import { push, ref } from "firebase/database";
import { Formik } from "formik";
import { useNavigate } from "react-router";
import { Form, DatePicker, Input, Button, message } from "antd";
import * as Yup from "yup";
import { database } from "../../firebase";
import dayjs from "dayjs";
import Logo from "../../../public/logo.png";

const Create = () => {
  const [loading, setLoading] = useState(false);
  const navigation = useNavigate();
  const initialValues = {
    title: "",
    cost: 0,
    date: new Date()?.toDateString(),
  };

  //   const writeData =async () => {
  //     setLoading(true);
  //     try {
  //       await set(ref(database, "expense"), values);
  //       message.success("Record added successfully!");
  //       navigation("/expenses");
  //     } catch (error) {
  //       console.log(error);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  const handleSubmit = async (values: any) => {
    setLoading(true);
    try {
      await push(ref(database, "expense"), values);
      message.success("Record added successfully!");
      navigation("/");
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  console.log();

  return (
    <div className="bg-white w-full h-full flex flex-col items-center justify-center">
      <div className="h-1/5">
        <img src={Logo} height={40} width={150} />
      </div>

      <div className="h-3/4 w-full flex flex-col items-center justify-center">
        <h1 className="text-gray-900  text-2xl font-semibold">Create Form</h1>
        <div className="w-full flex justify-end my-4 px-4">
          <button
            className="loginBtn py-1 w-1/2"
            type="button"
            onClick={() => navigation("/")}
          >
            Back to list
          </button>
        </div>
        <Formik
          initialValues={initialValues}
          validationSchema={Yup.object().shape({
            cost: Yup.number().min(1).required("Cost is required"),
            date: Yup.string().required("date is required"),
            title: Yup.string().required("title is required"),
          })}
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
            setFieldValue,
          }) => (
            <Form
              layout="vertical"
              onFinish={handleSubmit}
              className="w-full px-4"
              // style={{ maxWidth: "300px", margin: "20px auto" }}
            >
              <Form.Item
                label="Title"
                validateStatus={errors.title && touched.title ? "error" : ""}
                help={errors.title && touched.title ? errors.title : ""}
              >
                <Input
                  // className="custom-input"
                  name="title"
                  value={values.title}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
              </Form.Item>
              <Form.Item
                label="Rupees"
                validateStatus={errors.cost && touched.cost ? "error" : ""}
                help={errors.cost && touched.cost ? errors.cost : ""}
              >
                <Input
                  // className="custom-input"
                  type="number"
                  name="cost"
                  value={values.cost}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
              </Form.Item>
              <Form.Item
                label="Date"
                validateStatus={errors.date && touched.date ? "error" : ""}
                help={errors.date && touched.date ? errors.date : ""}
              >
                <DatePicker
                  style={{ width: "100%" }}
                  name="date"
                  value={values.date ? dayjs(values.date) : null}
                  onChange={(date: any) =>
                    setFieldValue("date", new Date(date)?.toDateString())
                  }
                  onBlur={handleBlur}
                  disabledDate={(current) =>
                    current && current > dayjs().endOf("day")
                  }
                />
                {/* <Input
                type="date"
                disabled={dayjs(values.date) > dayjs(new Date())}
                // disabledDate={disablePastDates}
                // className="custom-input"
                name="date"
                value={values.date}
                onChange={handleChange}
                onBlur={handleBlur}
                /> */}
              </Form.Item>
              <span className="my-8 items-center justify-center flex w-full">
                <Button
                  loading={loading}
                  className="loginBtn w-full"
                  type="primary"
                  htmlType="submit"
                  disabled={isSubmitting}
                >
                  Submit
                </Button>
              </span>
            </Form>
          )}
        </Formik>
        {/* <button onClick={writeData}>Write User</button> */}
        {/* <pre >{JSON.stringify(userData, null, 2)}</pre> */}
      </div>
    </div>
  );
};

export default Create;
