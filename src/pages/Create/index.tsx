import { useEffect, useState } from "react";
import { child, get, push, ref } from "firebase/database";
import { Formik } from "formik";
import { useNavigate, useParams } from "react-router";
import { Form, DatePicker, Input, Button, message, Spin } from "antd";
import * as Yup from "yup";
import { database } from "../../firebase";
import dayjs from "dayjs";
import Logo from "../../../public/logo.png";
import { ArrowLeftOutlined, DoubleLeftOutlined } from "@ant-design/icons";

const Create = () => {
  const { id } = useParams();
  const [totalCosts, setTotalCosts] = useState("");
  const [totals, setTotals] = useState("");
  const [loading, setLoading] = useState(true);
  const navigation = useNavigate();
  const initialValues = {
    title: "",
    cost: 0,
    date: new Date()?.toDateString(),
  };

  const handleSubmit = async (values: any) => {
    setLoading(true);
    try {
      await push(ref(database, `total/${id}/expense`), values);
      // await push(ref(database, "expense"), values);
      setLoading(false);
      message.success("Record added successfully!");
      navigation(`/expense/${id}`);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  const readData = () => {
    setLoading(true);
    get(child(ref(database), `total/${id}`))
      .then((res) => {
        if (res?.exists()) {
          const data = res?.val();
          setTotals(data?.title);
          const dats = Object?.values(data?.expense);
          const totals = dats
            ?.map((it: any) => it?.cost)
            ?.reduce((it: any, nn: any) => it + nn);

          setTotalCosts(totals);
          setLoading(false);
          // setModal(false);
        }
      })
      .catch((err: any) => {
        console.log(err);
        setLoading(false);
      })
      .finally(() => {
        setLoading(false);
      });
  };
  useEffect(() => {
    readData();
  }, []);

  return (
    <div className="bg-white w-full h-full flex flex-col items-center justify-center">
      <div className="h-1/5">
        <img src={Logo} height={40} width={150} />
      </div>
      {totalCosts && totals ? (
        <div className="flex justify-between gap-5 w-full px-4">
          <div className="text-black w-1/2 text-center flex flex-col rounded-xl mt-4 p-4  font-bold bg-green-300">
            <span>{totals ? "Total Income" : ""}</span>
            <span className="text-green-800"> Rs.{totals}</span>
          </div>
          <div className="text-black w-1/2 text-center  flex flex-col rounded-xl mt-4 p-4 font-bold bg-red-300">
            <span>{totals ? "Remaining" : ""}</span>
            <span className="text-red-800">
              Rs.{Number(totals) - Number(totalCosts)}
            </span>
          </div>
        </div>
      ) : null}
      {loading ? (
        <div className="h-[96px] flex items-center justify-start">
          <Spin />
        </div>
      ) : (
        ""
      )}
      <div className="mt-4 h-3/4 w-full flex flex-col items-center">
        <h1 className="text-gray-900  text-2xl font-semibold">Create Form</h1>
        <div className="w-full gap-5 flex justify-center my-4 px-4">
          <Button
            className="bg-red-700 text-white flex items-center w-1/2"
            onClick={() => navigation(`/expense/${id}`)}
            icon={<ArrowLeftOutlined />}
          >
            Expense list
          </Button>
          <Button
            className="bg-green-900 text-white flex items-center w-1/2"
            onClick={() => navigation(`/`)}
            icon={<DoubleLeftOutlined />}
          >
            Income list
          </Button>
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
