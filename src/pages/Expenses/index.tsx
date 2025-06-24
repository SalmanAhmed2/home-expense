import { useEffect, useState } from "react";
import {
  ref,
  get,
  child,
  // remove,
  // set,
} from "firebase/database";
import { database } from "../../firebase";
import {
  Button, //message,
  List,
  // Form,
  // Input,
} from "antd";
import { useNavigate, useParams } from "react-router";
import VirtualList from "rc-virtual-list";
// import { DeleteOutlined } from "@ant-design/icons";
import Logo from "/logo.png";
import { DoubleLeftOutlined, FileAddOutlined } from "@ant-design/icons";

const Expenses = () => {
  const navigation = useNavigate();
  const { id } = useParams();
  const [totals, setTotals] = useState("");
  // const [total, setTotal] = useState("");
  // const [modal, setModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [userData, setUserData] = useState<any>(null);

  const readData = () => {
    setLoading(true);
    get(child(ref(database), `total/${id}`)).then((res) => {
      if (res?.exists()) {
        console.log(res?.val());

        setTotals(res?.val()?.title);
        // setModal(false);
      }
    });
    get(child(ref(database), `total/${id}/expense`))
      .then((snapshot: any) => {
        if (snapshot?.exists()) {
          const data = snapshot?.val();
          const expenses = Object.entries(data)?.map(([id, item]: any) => ({
            id,
            ...item,
          }));

          setUserData(expenses);
          setLoading(false);

          //   setUserData(snapshot?.val());
        } else {
          setLoading(false);
          console.log("No data available");
        }
      })
      .catch((error) => {
        console.error(error);
      })
      .finally(() => {
        setLoading(false);
      });
  };
  // const handleDelete = async ({ id }: any) => {
  //   setLoading(true);
  //   try {
  //     await remove(ref(database, `expense/${id}`));
  //     message.success("Expense deleted successfully!");
  //     readData();
  //   } catch (error) {
  //     console.error("Delete failed:", error);
  //   } finally {
  //     setLoading(false);
  //   }
  // };
  // const handleSubmit = async () => {
  //   try {
  //     await set(ref(database, "total"), total)?.then((resp) => resp);
  //     setModal(false);
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };
  useEffect(() => {
    readData();
  }, []);
  const totalCosts = userData?.length
    ? userData
        ?.map((it: any) => it?.cost)
        ?.reduce((it: any, nn: any) => it + nn)
    : 0;

  return (
    <div className="w-full h-full flex flex-col justify-center items-center bg-white">
      <div className="h-1/5">
        <img src={Logo} height={40} width={150} />
      </div>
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

      <div className="w-full h-3/4 px-2 flex flex-col justify-start mt-4">
        {/* <h1 className="text-2xl text-gray-900 font-semibold text-center">
          Daily Expenses List
        </h1> */}
        <div className="w-full flex justify-center gap-5">
          <Button
            className="bg-blue-950 text-white flex items-center justify-center w-1/2 my-4"
            onClick={() => navigation(`/create/${id}`)}
            icon={<FileAddOutlined />}
          >
            Create New
          </Button>
          <Button
            className="bg-green-950 text-white flex items-center justify-center w-1/2 my-4"
            onClick={() => navigation(`/`)}
            icon={<DoubleLeftOutlined />}
          >
            Income List
          </Button>
        </div>

        {userData?.length && !loading ? (
          <List loading={loading}>
            <VirtualList
              data={userData}
              height={350}
              itemHeight={47}
              itemKey="id"
              className="px-4"
            >
              {(item: any) => (
                <List.Item key={item.id}>
                  <List.Item.Meta
                    title={<span>{item.title}</span>}
                    description={item.date}
                  />
                  <div className="flex gap-2 justify-end items-center">
                    <div className="text-red-700 font-bold">
                      Rs.{item?.cost}
                    </div>

                    {/* <span onClick={() => handleDelete({ id: item?.id })}>
                      <DeleteOutlined />
                    </span> */}
                  </div>
                </List.Item>
              )}
            </VirtualList>
          </List>
        ) : (
          <div className="flex justify-center items-center w-full h-24">
            {!loading && (
              <h2 className="text-2xl text-gray-500 font-semibold">
                No entries found!
              </h2>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Expenses;
