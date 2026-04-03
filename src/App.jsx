
import { FcCallback } from "react-icons/fc";
import "./App.css";
import Banner from "./components/homepage/banner/Banner";
import Players from "./components/homepage/players/Players";

import Navbar from "./components/navbar/Navbar"
import { Suspense, useState } from "react";

const fetchPlayers = async () => {
  const res = await fetch('/data.json')
  return res.json()
}




function App() {
  const promisePlayers = fetchPlayers()
  const [coin, setCoin] = useState(50000);


  return (
    <>
      <Navbar coin={coin}></Navbar>
      <Banner></Banner>
      <Suspense fallback={<span className="loading loading-dots loading-xl"></span>}>
        <Play ers promisePlayers={promisePlayers} setCoin={setCoin}
          coin={coin}> </Players>


      </Suspense>
    </>
  );
}

export default App;
