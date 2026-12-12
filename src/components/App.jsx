import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import Nav from "./Nav";
import Home from "./Home";
import { useEffect, useState } from "react";
import axios from "axios";
import CharacterDetails from "../pages/CharacterDetails";

function App() {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([null]);
  const [loading, setLoading] = useState(false);
  const [text, setText] = useState("");

  async function getData() {
    const { data } = await axios.get(
      "https://genshin-api-f73a.onrender.com/characters/all",
    );
    setData(data);
  }

  useEffect(() => {
    getData();
  }, []);
  return (
    <>
      <Router>
        <Nav data={data} onSearch={setFilteredData} setLoading={setLoading} setText={setText}/>
        <Routes>
          <Route path="/" element={<Home data={filteredData} setFilteredData={setFilteredData} loading={loading} text={text}/>}></Route>
          <Route path="/:character" element={<CharacterDetails />}></Route>
        </Routes>
      </Router>
    </>
  );
}

export default App;
