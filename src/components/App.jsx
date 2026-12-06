import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import Landing from "./Landing";
import Nav from "./Nav";

function App() {
  const [data, setData] = useState([]);

  async function getData() {
    const { data } = await axios.get("https://genshin.jmp.blue/characters/all");
    setData(data);
  }

  useEffect(() => {
    getData();
  }, []);

  return (
    <>
      <section id="landing">
        <Landing />
        <Nav />
      </section>
    </>
  );
}

export default App;
