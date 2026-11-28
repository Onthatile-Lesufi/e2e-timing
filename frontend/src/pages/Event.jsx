import { useEffect, useState, createContext, useContext } from "react";
import BannerImg from "../assets/banners/sky-1.jpg";
import StatusTypes from "../utilities/StatusTypes";
import EventTimetableSection from "../sub-sections/EventTimetableSection";
import EventAthleteSection from "../sub-sections/EventAthleteSection";
import EventResultSection from "../sub-sections/EventResultSection";
import EventTicketSection from "../sub-sections/EventTicketSection";
import EventIndividualAthleteSection from "../sub-sections/EventIndividualAthleteSection";

export const ActionContext = createContext(null);

const Event = () => {
    const [ eventDetails, setEventDetails ] = useState(null);
    const [ tabList, setTabList ] = useState([]);
    const [ tabContents, setTabContents ] = useState(<></>);
    const tabs = [
        {
            label: "Timetable",
            content: <EventTimetableSection/>
        },
        {
            label: "Athletes",
            content: <EventAthleteSection/>
        },
        {
            label: "Results",
            content: <EventResultSection/>
        },
        {
            label: "Tickets",
            content: <EventTicketSection/>
        },
    ];

    let disableCheck = !eventDetails || (eventDetails.status === StatusTypes.CANCELLED || eventDetails.status === StatusTypes.FINISHED);
    let tabIndex = 0;

    function UpdateTabContents (incoming) {
        let _result = tabs.find(tab => tab.label === incoming);
        
        if (_result === null) return;
        // console.log(`Event UpdateTabContents | _results [${_result.label}]`);
        setTabContents(_result.content);
    }

    function LoadAthlete (incoming) {
        setTabContents(<EventIndividualAthleteSection athleteId={incoming} />);
    }

    function UpdateTabList () {
        let _result = [];
        tabs.forEach((tab) => (
            _result.push(
                <div className="w-full h-full hover:bg-off-rouge hover:cursor-pointer text-white font-bold text-2xl font-main" onClick={() => UpdateTabContents(tab.label)}>
                    <p className="w-full h-full flex items-center justify-center" >{tab.label}</p>
                </div>
            )
        ));
        setTabList(_result);
    }

    useEffect(() => {
        UpdateTabList();
        UpdateTabContents("Timetable");
    },[])

    return (
        <div className="w-full min-h-screen">
            <div className="relative h-75 md:h-120">
                <img className="w-full h-full absolute object-cover" src={BannerImg}/>
                <div className="relative w-full h-full pt-30 md:pt-50 px-10 md:px-60">
                    <div className="w-full h-full flex items-center mb-10">
                        <div className="float-left">
                            <h2 className="uppercase font-main text-white text-2xl mb:text-8xl italic font-bold">
                                {eventDetails?
                                eventDetails.name
                                :
                                "Event Name"
                                }
                            </h2>
                            <h3 className="uppercase font-main text-white mb:text-4xl italic font-bold">
                                {eventDetails?
                                `${eventDetails.date} - ${eventDetails.venue}`
                                :
                                "Date - Venue"
                                }
                            </h3>
                        </div>
                    </div>
                </div>  
            </div>
            
            <div className="relative w-full min-h-screen">
                <div className=" w-full justify-center items-center grid grid-cols-2 h-40 md:h-25 bg-rouge md:grid-cols-4">
                    {tabList}
                </div>

                <div class=" border-base-300 bg-base-100 rounded-box p-6 h-fit">
                    <ActionContext.Provider value={LoadAthlete}>
                        <div class="tab-pane">{tabContents}</div>
                    </ActionContext.Provider>
                </div>
            </div>
        </div>
    )
} 

export default Event;