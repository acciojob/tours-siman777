import React from "react";
import useFectch from "../hooks/useFetch";

const App = () => {
    const API="https://www.course-api.com/react-tours-project";
    const {data,setData,loading,error,fetchData}=useFectch(API);

    console.log("Data:", data);
console.log("Loading:", loading);
console.log("Error:", error);
    if(loading) return <h2>Loading...</h2>
    if(error) return <h2>{error}</h2>
    return(
      <main id="main">

      </main>
    )
}
export default App;
