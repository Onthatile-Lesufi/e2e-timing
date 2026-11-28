import { useState } from "react";

const TicketCounter = ({ categoryName, passthrough}) => {
    const [ tally, setTally ] = useState(0);

    function DecTally() {
        let _result = tally > 0 ? tally - 1 : tally; 

        setTally(_result);

        passthrough(_result);
    }

    function IncTally() {
        let _result = tally + 1; 

        passthrough(_result);

        setTally(_result);
    }

    return(
        <div className="grid grid-cols-1 mb-5">
            <p className="mb-2">{categoryName}:</p>
            <div>
                <button className="w-7 h-7 bg-rouge rounded-full text-white font-black float-left hover:cursor-pointer hover:bg-off-rouge" onClick={DecTally}>-</button>
                <p className="float-left ml-2.5 mr-2.5">{tally}</p>
                <button className="w-7 h-7 bg-rouge rounded-full text-white font-black float-left hover:cursor-pointer hover:bg-off-rouge" onClick={IncTally}>+</button>
            </div>
        </div>
    )
}

export default TicketCounter;