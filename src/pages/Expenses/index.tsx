import { useEffect, useState } from "react";
import { ref, get, child, remove } from "firebase/database";
import { database } from "../../firebase";
import { Button, message, List } from "antd";
import { useNavigate } from "react-router";
import VirtualList from "rc-virtual-list";
import { DeleteOutlined } from "@ant-design/icons";
import Logo from "../../../public/logo.png";

const Expenses = () => {
  const navigation = useNavigate();
  const [loading, setLoading] = useState(true);
  const [userData, setUserData] = useState<any>(null);
  console.log(userData, "=======userData");

  const readData = () => {
    setLoading(true);
    get(child(ref(database), "expense"))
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
  const handleDelete = async ({ id }: any) => {
    setLoading(true);
    try {
      await remove(ref(database, `expense/${id}`));
      message.success("Expense deleted successfully!");
      readData();
    } catch (error) {
      console.error("Delete failed:", error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    readData();
  }, []);
  return (
    <div className="w-full h-full flex flex-col justify-center items-center bg-white">
      <div className="h-1/5">
        <img src={Logo} height={40} width={150} />
      </div>
      <div className="w-full h-3/4 px-2 flex flex-col justify-center">
        <h1 className="text-2xl text-gray-900 font-semibold text-center">
          Daily Expenses List
        </h1>
        <div className="w-full flex justify-end">
          <Button
            className="loginBtn w-full my-4"
            onClick={() => navigation("/create")}
          >
            Create New
          </Button>
        </div>
        {/* <Table
          loading={loading}
          dataSource={userData}
          columns={[
            {
              title: "Title",
              dataIndex: "title",
              key: "title",
            },
            {
              title: "Cost",
              dataIndex: "cost",
              key: "cost",
            },
            {
              title: "Date",
              dataIndex: "date",
              key: "date",
            },
            {
              title: "Actions",
              key: "actions",
              render: ({ id }) => (
                <span onClick={() => handleDelete({ id })}>
                  <DeleteOutlined />
                </span>
              ),
            },
          ]}
        /> */}
        {userData?.length && !loading ? (
          <List loading={loading}>
            <VirtualList
              data={userData}
              height={450}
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
                    <div>Rs.{item?.cost}</div>

                    <span onClick={() => handleDelete({ id: item?.id })}>
                      <DeleteOutlined />
                    </span>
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
