import React, { useEffect, useState } from 'react'
import "./Recommanded.css"
import Thumbnail1 from "../../assets/thumbnail1.png";
import Thumbnail2 from "../../assets/thumbnail2.png";
import Thumbnail3 from "../../assets/thumbnail3.png";
import Thumbnail4 from "../../assets/thumbnail4.png";
import Thumbnail5 from "../../assets/thumbnail5.png";
import Thumbnail6 from "../../assets/thumbnail6.png";
import Thumbnail7 from "../../assets/thumbnail7.png";
import Thumbnail8 from "../../assets/thumbnail8.png";
import { API_KEY } from '../../data';
import formatViews from '../../data'
import { Link} from "react-router-dom";
const Recommanded = ({categoryId}) => {

    const [api_data,setApi_data] = useState([]);

    //fetches the related category data
    const fetchRecommandation = async ()=>{
        const data_URL = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&chart=mostPopular&regionCode=IN&maxResults=45&videoCategoryId=${categoryId}&key=${API_KEY}`;

        await fetch(data_URL).then(data=>data.json()).then(data=>setApi_data(data.items));
        
    }

    //perform the function only single time
    useEffect(()=>{
        fetchRecommandation();
    },[]);

  return (
    <div className='recommanded'>

        {api_data.map((item,index)=>{
            return (
                <Link to={`/video/${item.snippet.categoryId}/${item.id}`} key={index} className="side-video-list">
                    <img src={item.snippet.thumbnails.medium.url} alt="" />
                    <div className="vid-info">
                        <h4>{item.snippet.title}</h4>
                        <p>{item.snippet.channelTitle}</p>
                        <p>{formatViews(item.statistics.viewCount)}view</p>
                    </div>
                </Link>
            )
        })}
        
    </div>
  )
}

export default Recommanded