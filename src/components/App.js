import React, { useState } from "react";
import useFectch from "../hooks/useFetch";
import Card from "./Card";


// {
//   "id": "rec6d6T3q5EBIdCfD",
//   "name": "Best of Paris in 7 Days Tour",
//   "info": "Paris is synonymous with the finest things that culture can offer — in art, fashion, food, literature, and ideas. On this tour, your Paris-savvy Rick Steves guide will immerse you in the very best of the City of Light: the masterpiece-packed Louvre and Orsay museums, resilient Notre-Dame Cathedral, exquisite Sainte-Chapelle, and extravagant Palace of Versailles. You'll also enjoy guided neighborhood walks through the city's historic heart as well as quieter moments to slow down and savor the city's intimate cafés, colorful markets, and joie de vivre. Join us for the Best of Paris in 7 Days!",
//   "image": "https://www.course-api.com/images/tours/tour-1.jpeg",
//   "price": "1,995"
// },


const App = () => {
  const API = "https://www.course-api.com/react-tours-project";
  const { data, setData, loading, error, fetchData } = useFectch(API);

  //console.log("Data:", data);
  function removecard(id) {
    const newData = data.filter((ele) => {
      return ele.id !== id;
    })
    setData(newData);
  }
if (loading) {
    return (
        <main id="main">
            <h2 className="loading">Loading...</h2>
        </main>
    );
}

  if (error) return <h2>{error}</h2>

  if (data.length === 0) {
    return (
      <main id="main">
        <h2>No more tours</h2>
        <button className="btn" onClick={fetchData}>
          Refresh
        </button>
      </main>
    );
  }

  return (

      <main id="main">
        <h1 className="title">Our Tours</h1>
        {
          data.map((ele) => (
            <Card key={ele.id} data={ele} removecard={removecard} />
          ))
        }
      </main>

  )
}
export default App;
