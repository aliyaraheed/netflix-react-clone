import React, { useEffect, useRef, useState ,useMemo} from 'react';
import './TitleCards.css';
import cards_data from '../../assets/cards/Cards_data';
import {Link} from 'react-router-dom'

const TitleCards = ({title,category}) => {
  const[apiData,setApiData] = useState([]);

 const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4ZjMzODYzY2ZkMTQ2ODE0ZjAwOWRmZGMxZTYxMWQyOCIsIm5iZiI6MTc1NTU4ODY1My4wOTQsInN1YiI6IjY4YTQyODJkZWRmNzVhMjcxMzE3ZDNlZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.T90tyMH-u-rv2aq4CNFCGVPQ9RIqneXLVaDxxx5Z1eQ'
  }
};

useEffect(()=>{
fetch(`https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`, options)
  .then(res => res.json())
  .then(res => setApiData(res.results))
  .catch(err => console.error(err));

},[category]);

const movieCards = useMemo(() => {
    console.log("Mapping movies..."); 
    return apiData.map((card, index) => (
      <Link to={`/player/${card.id}`} className="card" key={card.id || index}>
        <img src={`https://image.tmdb.org/t/p/w500${card.backdrop_path}`} alt="" />
        <p>{card.original_title}</p>
      </Link>
    ));
  }, [apiData]);

return (
    <div className="titlecards">
      <h2>{title ? title : "Popular on Netflix"}</h2>
      <div className="card-list">{movieCards}</div>
    </div>
  );
}

export default TitleCards