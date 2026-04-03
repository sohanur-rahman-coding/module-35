import React, { use, useState } from 'react'
import AvailablePlayer from '../available  players/AvailablePlayers'
import Selected from '../selected players/selected';

export default function Players({ promisePlayers, coin, setCoin }) {
    const players = use(promisePlayers)
    const [selectedType, setSelectedType] = useState("available");
    const [selectedPlayers, setSelectedPlayers] = useState([])


    return (
        <div className='w-11/12 mx-auto'>
            <div className="flex justify-between items-center">

                {
                    selectedType === 'available' ? <h2 className="text-2xl font-bold my-3">Available Players</h2> : <h2 className="text-2xl font-bold my-3">selected players    </h2>
                }
                <div >
                    <button
                        onClick={() => setSelectedType("available")}
                        className={`btn ${selectedType === "available" ? "bg-[#E7FE29]" : ""}  rounded-r-none rounded-l-xl`}


                    >available</button>
                    <button
                        onClick={() => setSelectedType("selected")}
                        className={`btn ${selectedType === "selected" ? "bg-[#E7FE29]" : ""}  rounded-l-none rounded-r-xl`}
                    >
                        Selected
                    </button>

                </div>
            </div>
            {
                selectedType === 'available' ? <AvailablePlayer players={players} coin={coin} setCoin={setCoin} setSelectedPlayers={setSelectedPlayers} selectedPlayers={selectedPlayers}></AvailablePlayer>
                    : <Selected selectedPlayers={selectedPlayers} setSelectedPlayers={setSelectedPlayers}></Selected>

            }

        </div>
    )
}
