import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { GetMeetAthletePerformances } from "../services/EventServices";

const EventIndividualAthleteSection = (index) => {
    const [ athlete, setAthlete ] = useState(null);
    const navigation = useNavigate();

    async function GetAthlete() {
        try {
            const _athlete = await GetMeetAthletePerformances(index);
            setAthlete(_athlete);
            console.log(_athlete);
            
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        GetAthlete();
    },[]);

    if (!athlete) {
        return(
            <div className="w-full min-h-screen">
                <span className="loading loading-spinner loading-xl"></span>
                <p>Loading...</p>
            </div>
        )
    }

    return (
        <div className="w-full min-h-screen grid grid-cols-1 md:grid-cols-2">
            <div className="text-left">
                <div className="px-10">
                    <h2 className="font-bold text-3xl font-main hover:underline hover:cursor-pointer" onClick={() => navigation("/results")}>
                        {athlete ? `${athlete.firstName} ${athlete.lastName}` : "Athlete"}
                    </h2>
                    <p><b>Date of Birth:</b> {athlete ? `${athlete.birthDate.getDate()}/${athlete.birthDate.getMonth()}/${athlete.birthDate.getFullYear()}` : "Date"}</p>
                    <p><b>Gender:</b> {athlete ? `${athlete.gender}` : "Gender"}</p>
                </div>
                
            </div>
            <div>
                <h3 className="font-bold text-3xl font-main">Results</h3>
                <div className="border-2"/>
                {athlete.performances.map(p => 
                    <div className="h-10.5 w-full content-center">
                        <div className="h-full flex items-center">
                            <p>{p.event} - <b>{p.performance}</b></p> 
                        </div>
                        <hr/>
                    </div>
                )}
            </div>
        </div>
    );
}

export default EventIndividualAthleteSection;