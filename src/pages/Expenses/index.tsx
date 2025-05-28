import { useEffect, useState } from "react";
import { ref, get, child, remove } from "firebase/database";
import { database } from "../../firebase";
import { Button, message, Table } from "antd";
import { DeleteOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router";

const Expenses = () => {
  const navigation = useNavigate();
  const [loading, setLoading] = useState(true);
  const [userData, setUserData] = useState<any>(null);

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
      <div className="w-full px-2">
        <div className="w-full flex justify-end">
          <Button
            className="loginBtn w-full my-4"
            onClick={() => navigation("/create")}
          >
            Create New
          </Button>
        </div>
        <Table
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
        />
      </div>
    </div>
  );
};

export default Expenses;
