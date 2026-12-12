import Nav from "./Nav";
import Home from "./Home";
import { useEffect, useState } from "react";
import axios from "axios";
const Layout = () => {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([null]);
  const [loading, setLoading] = useState(false);
  const [text, setText] = useState("");

  async function getData() {
    const { data } = await axios.get("https://genshin-api-f73a.onrender.com/characters/all");
    setData(data);
  }

  useEffect(() => {
    getData();
  }, []);

  return (
    <>
      <Nav data={data} onSearch={setFilteredData} setLoading={setLoading} setText={setText}/>
      <Home data={filteredData} setFilteredData={setFilteredData} loading={loading} text={text}/>
    </>
  );
};

export default Layout;
