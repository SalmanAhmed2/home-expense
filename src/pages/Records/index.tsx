import { useEffect, useState } from "react";
import { Card, Table } from "antd";
import BankLogo from "/summit-logo.png";
import { getReviews } from "../../utils/review";
import { ReloadOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { getCount } from "../../utils/totalEntries";
import { ArrowLeftOutlined } from "@ant-design/icons";
interface RecordPageProps {
  isOnline: boolean;
}

const columns = [
  {
    title: "User Experience",
    dataIndex: "brating",
    key: "brating",
  },
  {
    title: "User age",
    dataIndex: "bage",
    key: "bage",
  },
  {
    title: "User gender",
    dataIndex: "bgender",
    key: "bgender",
  },
  {
    title: "Branch manager",
    dataIndex: "brm",
    key: "brm",
  },
];
const Records: React.FC<RecordPageProps> = ({ isOnline }) => {
  const [counts, setCounts] = useState(0);
  const navigation = useNavigate();
  const [data, setData] = useState([]);
  const [dataSource, setDataSource] = useState([]);

  const getCounts = async () => {
    const counts: any = await getCount();
    setCounts(counts[0]?.count || 0);
  };

  useEffect(() => {
    getCounts();
    getReviews().then((result: any) => {
      if (result?.length) {
        setData(result);
        const dat = result?.map((it: any) => ({
          brating: it?.brating,
          bage: it?.bage,
          bgender: it?.bgender,
          brm: it?.brm,
        }));
        setDataSource(dat);
      }
    });
  }, []);

  useEffect(() => {
    setData([]);
  }, [isOnline]);

  return (
    <div className="p-12 w-full  bg-white h-full">
      <Card
        style={{ boxShadow: "none" }}
        bordered={false}
        className=" md:mx-12 rounded-2xl"
      >
        <div className="w-full flex flex-col items-center justify-center text-center">
          <img src={BankLogo} height={70} width={300} />
          <div className="flex w-full items-center justify-between">
            <span className="flex items-center">
              <div className="w-100 flex justify-start">
                <span
                  className="cursor-pointer mx-4 text-3xl text-blue-950"
                  onClick={() => navigation("/")}
                >
                  <ArrowLeftOutlined />
                </span>
              </div>
              <h1 className="text-[#7b7777] sm:my-8 xs:my-4 xxs:my-2  text-2xl font-bold">
                Queue: {data?.length}
              </h1>
            </span>
            <span className="flex items-center">
              <h1 className="text-green-700 sm:my-8 xs:my-4 xxs:my-2  text-2xl font-bold">
                Total Entries: {counts}
              </h1>
              <button
                onClick={() => navigation(0)}
                className="ml-4 border-none focus:outline-none bg-slate-800 text-white flex items-center px-4 py-1 rounded-md "
              >
                <ReloadOutlined style={{ marginRight: 5 }} /> Upload
              </button>
            </span>
          </div>

          <div className="w-full">
            <Table dataSource={dataSource} columns={columns} />
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Records;
