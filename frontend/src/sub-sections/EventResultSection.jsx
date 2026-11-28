import { useContext, useEffect, useState } from "react";
import { GetEventCategories, GetEventResults } from "../services/EventServices";
import { ActionContext } from "../pages/Event";

const EventResultSection = () => {
    const [ results, setResults ] = useState([]);
    const [ resultVisual, setResultsVisual ] = useState([]);
    const [ eventNames, setEventNames ] = useState([]);
    const triggerParentAction = useContext(ActionContext);

    const GetBackGroundColour = (pos) => ({
        1: "#FFCF60",
        2: "#D6D6D6",
        3: "#C47331",
    })[pos] ?? "white";

    async function GetResults() {
        let _results = await GetEventResults();
        setResults(_results);
    }

    async function GetEventNames() {
        let _results = await GetEventCategories();
        
        let _category = [];

        _results.forEach(category => {
            _category.push(
                <option>{category}</option>
            )
        });

        setEventNames(_category);
    }

    function UpdateResultVisual () {
        let _visual = [];
        results.forEach(result => {
            let _temp = [];
            _temp.push(<h3 className="font-bold text-2xl mb-2">{result.name}</h3>)
            _temp.push(<hr className="mb-1"/>)
            let _results = [];
            let _i = 1;
            result.results.forEach(result => {
                _results.push(
                    <tr onClick={() => triggerParentAction(1)} className="w-full h-fit pt-2.5 pb-2.5 pl-5 hover:cursor-pointer hover:brightness-90 transition" style={{
                        background: GetBackGroundColour(_i),
                    }}>
                        <th><strong>{_i}.</strong></th>
                        <td>{result.firstName}, {result.lastName}</td>
                        <td>{result.performance.toFixed(2)}</td>
                    </tr>
                );
                _i++;
            });

            _temp.push(
                <table className="table mb-5 table-fixed">
                    <thead>
                        <tr className="w-full h-full bg-off-black text-white">
                            <th className="w-16">Pos.</th>
                            <th className="w-auto">Name</th>
                            <th className="w-1/3">Performance</th>
                        </tr>
                        <tr className="h-1"></tr>
                    </thead>
                    <tbody>
                        {_results}
                    </tbody>
                </table>
            );

            _visual.push(_temp);
        });
        setResultsVisual(_visual);
    }

    useEffect(() => {
        GetEventNames ();
        GetResults ();
    },[]);

    useEffect(() => {
        UpdateResultVisual ();
    }, [results]);

    return (
        <div className="w-full min-h-screen"> 
            <div className="w-full min-h-35 border-1 pl-10 mb-7">
                <div className="w-full">
                    <fieldset className="fieldset float-left w-50">
                        <legend className="fieldset-legend">Discipline</legend>
                        <select 
                            className="select border rounded-lg border-gray-400 bg-gray-50"    
                            onChange={incoming => FilterList({Age: incoming.target.value})}
                        >
                            {eventNames}
                        </select>
                    </fieldset>
                    <fieldset className="fieldset float-left w-50">
                        <legend className="fieldset-legend">Age Group</legend>
                        <select 
                            className="select border rounded-lg border-gray-400 bg-gray-50"    
                            onChange={incoming => FilterList({Age: incoming.target.value})}
                        >
                            <option></option>
                            <option>Under 16</option>
                            <option>Under 18</option>
                            <option>Under 20</option>
                            <option>Senior</option>
                            <option>Master</option>
                        </select>
                    </fieldset>
                    <fieldset className="fieldset float-left w-50">
                        <legend className="fieldset-legend">Gender</legend>
                        <select 
                            className="select border rounded-lg border-gray-400 bg-gray-50"    
                            onChange={incoming => FilterList({Age: incoming.target.value})}
                        >
                            <option></option>
                            <option>Male</option>
                            <option>Female</option>
                        </select>
                    </fieldset>
                </div>
                
                <button className="btn">Search</button>
            </div>
            {resultVisual.length >= 0?
                resultVisual
            :
                <div className="w-fit h-30 grid justify-center items-center text-center">
                    <span className="loading loading-bars loading-xl text-off-rouge w-20 h-fit"></span>
                    <p className="h-fit">Loading</p>
                </div> 
            }
        </div>
    )
}

export default EventResultSection;