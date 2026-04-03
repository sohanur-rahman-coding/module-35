import React, { useState } from "react";
import Card from "../../ui/Card";

const AvailablePlayers = ({
    players, coin, setCoin, setSelectedPlayers, selectedPlayers

}) => {
    return (
        <div className="w-11/12 mx-auto">


            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {players.map((player) => {
                    return (
                        <Card
                            player={player}
                            coin={coin}
                            setCoin={setCoin}
                            setSelectedPlayers={setSelectedPlayers}
                            selectedPlayers={selectedPlayers}
                        />
                    );
                })}
            </div>
        </div>
    );
};

export default AvailablePlayers