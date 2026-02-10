import React, { useEffect, useState } from 'react'
import "./Feed.css"
import Thumbnail1 from "../../assets/thumbnail1.png";
import Thumbnail2 from "../../assets/thumbnail2.png";
import Thumbnail3 from "../../assets/thumbnail3.png";
import Thumbnail4 from "../../assets/thumbnail4.png";
import Thumbnail5 from "../../assets/thumbnail5.png";
import Thumbnail6 from "../../assets/thumbnail6.png";
import Thumbnail7 from "../../assets/thumbnail7.png";
import Thumbnail8 from "../../assets/thumbnail8.png";
import { Link} from "react-router-dom";
import { API_KEY } from '../../data';
import formatViews from '../../data'
import moment from 'moment';

const Feed = ({category}) => {
    const [data,setData] = useState([]);
    const fetchData = async ()=>{
        const video_list_URL =  `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&maxResults=50&regionCode=IN&videoCategoryId=${category}&key=${API_KEY}`;

        await fetch(video_list_URL)
        .then(response=>response.json())
        .then(data=>setData(data.items));

    }

    useEffect(()=>{
        fetchData();
    },[category]);//it will run only at first time and also when category changes then update

  return (
    <div className="feed">

        {data.map((item,index)=>{
            return(
                <Link to={`video/${item.snippet.categoryId}/${item.id}`} className="card">
                    <img src={item.snippet.thumbnails.medium.url} alt="" />
                    <h2>{item.snippet.title}</h2>
                    <h3>{item.snippet.channelTitle}</h3>
                    <p>{formatViews(item.statistics.viewCount)} &bull; {moment(item.snippet.publishedAt).fromNow()}</p>
                </Link>
            )
        })}

    </div>
  )
}

export default Feed