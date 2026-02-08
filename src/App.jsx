//component - a functon which return html/xml, component name should start with capital letter.
import Card from "./components/card";
import Counter from "./components/counter";
import Form from "./components/Form";
import Header from "./components/header"; 
import ReactState from "./components/ReactState";
import StudentsList from "./components/StudentsList";
import TrafficLightNew from "./components/TrafficLightNew";

function App(){
 
   return (
  <div className="card-list">
  <Form/>
  <ReactState />
   <Counter />
  <StudentsList />

 

   <TrafficLightNew title="RED LIGHT" color="red"/>
   <TrafficLightNew title="YELLOW LIGHT" color="yellow"/>
   <TrafficLightNew title="GREEN LIGHT" color="green"/>

 
    
      <div className="card-list">

        <Card title="card-1"/>
        <Card title="card-2" onSale={true}/>
        <Card title="card-3"/>
           <Card title="card-4">
    <div>
      <p> i am children content</p>
    </div>
   </Card>
   <card title="card-5">
         <p>
          <span>hello</span>
         </p>
   </card>
      </div>
     
      </div>
    
  

   
  )
}
export default App;


 
