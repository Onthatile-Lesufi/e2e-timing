import { useNavigate } from "react-router-dom";
import TicketCounter from "../components/TicketCounter";
import { useEffect, useState } from "react";


const EventTicketSection = () => {
    const [ generalTickets, setGeneralTickets ] = useState(0);
    const [ vipTickets, setVipTickets ] = useState(0);
    const [ clubTickets, setClubTickets ] = useState(0);
    const [ hospitalityTickets, setHospitalityTickets ] = useState(0);
    const [ eventName, setEventName ] = useState("");
    const ticketsOrdered = generalTickets > 0 || vipTickets > 0 || clubTickets > 0 || hospitalityTickets > 0;
    const navigate = useNavigate();

    function OnCheckout() {
        const _tickets  = {
            generalTickets: generalTickets,
            vipTickets: vipTickets,
            clubTickets: clubTickets,
            hospitalityTickets: hospitalityTickets
        }

        localStorage.setItem(eventName, _tickets);
        navigate("/checkout");
    }

    function GeneralPassthrough(tickets) {
        console.log(`[General] ${tickets}`);
        setGeneralTickets(tickets);
    }

    function VipPassthrough(tickets) {
        console.log(`[VIP] ${tickets}`);
        setVipTickets(tickets);
    }

    function ClubPassthrough(tickets) {
        console.log(`[Club] ${tickets}`);
        setClubTickets(tickets);
    }

    function HospitalityPassthrough(tickets) {
        console.log(`[Hospitality] ${tickets}`);
        setHospitalityTickets(tickets);
    }

    return(
        <div className="grid grid-cols-2 gap-4">
            <div>
                <p>Date:<br/>Insert Date</p>
                <p>Address:<br/>Insert Address</p>
                {/* Insert Google Map */}
            </div>
            <div>
                <TicketCounter categoryName={"General Entry"} passthrough={GeneralPassthrough}/>
                <TicketCounter categoryName={"VIP"} passthrough={VipPassthrough}/>
                <TicketCounter categoryName={"Club Pass"} passthrough={ClubPassthrough}/>
                <TicketCounter categoryName={"Hospitality Pass"} passthrough={HospitalityPassthrough}/>
                <button className={`btn float-left mt-7.5 border ${ticketsOrdered ? "" : "btn-disabled"}`} onClick={OnCheckout}>Continue</button>
            </div>
        </div>
    )
}

export default EventTicketSection;