import {Octagon, Tag} from "lucide-react";
import { Children } from "react";
function TrafficLightNew({ title , color , rules }){
    return(
         <div className={`trafficlight ${color}`}>
                    {
                        rules ? (<Tag className="trafficlight-icon" color="white"/>) 
                        :
                                (<Octagon className="trafficlight-icon" color="white"/>)
                    }
                    {
                        rules &&
                       <p> RED LIGHT</p>
                    }
                    
                        <h1>{title}</h1>
                        <p>RED LIGHT MEANS YOU HAVE TO STOP</p>
        
                
                 </div>
    )
}

export default TrafficLightNew