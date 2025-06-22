import React, { useEffect, useState } from "react";
import {
  Button, //message,
  List,
  Form,
  Input,
} from "antd";
import { child, get, push, ref, set } from "firebase/database";
import { database } from "../../firebase";
import { useNavigate } from "react-router-dom";

const TotalIncomes = () => {
  const navigation = useNavigate();
  const [totals, setTotals] = useState([]);
  const [total, setTotal] = useState("");
  const [loading, setLoading] = useState(false);
console.log(totals,"====totals");

  const readData = () => {
    setLoading(true);
    get(child(ref(database), "total")).then((res) => {
      if (res?.exists()) {
        const data:any = res?.val();
        const arr: any = [];
        Object.keys(data)?.map((it, ind) => {
          const exp = Object?.values(data)?.[ind]?.expense;
          const dats = Object?.values(exp);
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
  };

  const handleSubmit = async () => {
    try {
      await push(ref(database, "total"), { title: total })?.then(
        (resp) => resp
      );
      readData();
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
    <div className="w-full h-full flex flex-col justify-center items-center bg-white">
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
        <button className="loginBtn" onClick={handleSubmit}>
          Add New Icome
        </button>
      </div>
      <div className="flex w-full flex-col justify-between gap-5">
        {totals?.map((it: any) => (
          <div className="w-full flex justify-evenly">
            <div
              onClick={() =>
                navigation(`/expense/${it?.id}`, {
                  state: { total: it?.item?.title },
                })
              }
              className="text-black font-bold text-lg"
            >
              {it?.item?.title ? "Income Rs." : ""}
              <span className="text-blue-800">{it?.item?.title}</span>
            </div>
            <div className="text-black font-bold text-lg">
              {it?.item?.title ? "Remaining Rs." : ""}
              <span className="text-green-800">
                {Number(it?.item?.title) - Number(it?.exp)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TotalIncomes;
