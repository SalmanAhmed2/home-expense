import { useEffect, useState } from "react";
import {
  Button,
  // Button, //message,
  // List,
  Form,
  Input,
  message,
  Spin,
} from "antd";
import { child, get, push, ref } from "firebase/database";
import { database } from "../../firebase";
import { useNavigate } from "react-router-dom";
import Logo from "/logo.png";
import {
  CaretDownOutlined,
  DoubleRightOutlined,
  FileAddOutlined,
  PlusCircleOutlined,
} from "@ant-design/icons";

const TotalIncomes = () => {
  const navigation = useNavigate();
  const [totals, setTotals] = useState([]);
  const [total, setTotal] = useState("");
  const [loading, setLoading] = useState(true);

  const readData = () => {
    try {
      setLoading(true);
      get(child(ref(database), "total")).then((res) => {
        if (res?.exists()) {
          const data: any = res?.val();
          const arr: any = [];
          Object.keys(data)?.map((it, ind) => {
            const exp: any = Object?.values(data)?.[ind];
            const dats = Object?.values(exp?.expense);
            const totalCosts = dats
              ?.map((it: any) => it?.cost)
              ?.reduce((it: any, nn: any) => it + nn);
            arr.push({
              exp: totalCosts,
              id: it,
              item: Object?.values(data)?.[ind],
            });
          });
          // console.log(data, "----data");

          setTotals(arr);
          // setTotals(res?.val());
          setLoading(false);
        }
      });
    } catch (err) {
      setLoading(false);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (!total) {
      message.error("Please add income");
      return null;
    }
    try {
      await push(ref(database, "total"), {
        title: total,
        expense: { cost: 0, title: "", date: new Date()?.toDateString() },
      }).then(() => {
        setTotal("");
        readData();
      });
    } catch (error) {
      console.log(error);
    }
  };

  //   const totalCosts =
  //   userData
  //     ?.map((it: any) => it?.cost)
  //     ?.reduce((it: any, nn: any) => it + nn);

  useEffect(() => {
    readData();
  }, []);
  return (
    <div className="w-full h-full flex flex-col items-center bg-white">
      <div className="h-1/5">
        <img src={Logo} height={40} width={150} />
      </div>
      <div className="w-full flex flex-col justify-center items-center">
        <Form.Item label="" className="w-full">
          <Input
            className="bg-white custom-input text-black w-full"
            value={total}
            placeholder="Total Rupees"
            onChange={(e: any) => {
              const ra = e?.target?.value;
              setTotal(ra);
            }}
          />
        </Form.Item>
        <Button
          icon={<FileAddOutlined />}
          className="bg-blue-700 text-white flex justify-center items-center"
          onClick={handleSubmit}
        >
          Add New Income
        </Button>
      </div>
      <div className="mt-4 flex w-full flex-col gap-5 h-[400px] overflow-auto">
        {loading ? <Spin size="large" /> : null}

        {!loading && totals?.length
          ? totals?.map((it: any) => (
              <div
                key={it?.item?.id}
                className="w-full bg-gradient-to-r from-green-200 to-blue-200 py-2 flex border-b-2 items-center gap-5 px-2"
              >
                <div className="text-black  w-2/5 bg-white text-center flex flex-col rounded-xl mt-4 px-2  font-bold">
                  <span className="text-center  text-sm">
                    <CaretDownOutlined />
                    {it?.item?.title ? "Income" : ""}
                  </span>
                  <span className="text-green-800"> Rs.{it?.item?.title}</span>
                </div>
                <div className="text-black bg-white w-2/5 text-center flex flex-col rounded-xl mt-4 px-2  font-bold ">
                  <span className="text-center text-sm">
                    <PlusCircleOutlined /> {it?.item?.title ? "Remains" : ""}
                  </span>
                  <span className="text-red-800">
                    Rs.{Number(it?.item?.title) - Number(it?.exp || 0)}
                  </span>
                </div>

                <button
                  className=" px-2 text-black flex justify-center items-center text-sm"
                  onClick={() => navigation(`/expense/${it?.id}`)}
                >
                  <DoubleRightOutlined size={20} />
                </button>
              </div>
            ))
          : null}
      </div>
    </div>
  );
};

export default TotalIncomes;
