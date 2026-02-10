import React from 'react'
import video1 from"../../assets/video.mp4"
import like from"../../assets/like.png"
import dislike from"../../assets/dislike.png"
import share from"../../assets/share.png"
import save from"../../assets/save.png"
import user_profile from"../../assets/user_profile.jpg"
import jack from"../../assets/jack.png"
import { useEffect ,useState} from 'react'
import "./PlayVideo.css"
import { API_KEY } from '../../data'
import formatViews from '../../data'
import moment from 'moment'
import { useParams } from 'react-router-dom'


const PlayVideo = ({categoryId}) => {
    const { videoId } = useParams();
    const [api_data,setApiData] = useState(null);
    const [channelData ,setChannelData] = useState(null);
    const [commentData,setCommentData] = useState([]);

    //function to fetch the youtube video data 
    const fetchVideoData = async ()=>{

        const video_details_URL =  `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&id=${videoId}&key=${API_KEY}`;
        
        const res = await fetch(video_details_URL);
        const data = await res.json();

        if (!data.items || data.items.length === 0) {
            console.error("No video data found");
            return;
        }

        setApiData(data.items[0]);
    }

    const fetchOtherData = async ()=>{
        const channelData_URL = `https://youtube.googleapis.com/youtube/v3/channels?part=snippet%2CcontentDetails%2Cstatistics&id=${api_data.snippet.channelId}&key=${API_KEY}`;
        await fetch(channelData_URL).then(res=>res.json()).then(data =>setChannelData(data.items[0]));

        //fetching comment data
        const comment_data_URL = `https://youtube.googleapis.com/youtube/v3/commentThreads?part=snippet%2Creplies&maxResults=50&videoId=${videoId}&key=${API_KEY}`
        await fetch(comment_data_URL).then(res=>res.json()).then(data=>setCommentData(data.items));
    }

    useEffect(()=>{
        fetchVideoData();
    },[videoId])

    //when video data extract then extract only extract channel details
    useEffect(()=>{
        if (!api_data) return;
        fetchOtherData();
    },[api_data]);
    
    return (
        <div className="play-video">
 
            <iframe  src={`https://www.youtube.com/embed/${videoId}`} title="Thor Will Return | Avengers: Doomsday in Theaters December 18, 2026" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

            <h3>{api_data?api_data.snippet.title:"title here"}</h3>
            <div className="play-video-info">
                <p>{api_data
                    ? `${formatViews(api_data.statistics.viewCount)} • ${moment(api_data.snippet.publishedAt).fromNow()}`
                    : "0 views • loading"}
                </p>
                <div>
                    <span><img src={like} alt="" />{api_data?formatViews(api_data.statistics.likeCount):"0 likes"}</span>
                    <span><img src={dislike} alt="" />4k</span>
                    <span><img src={share} alt="" />share</span>
                    <span><img src={save} alt="" />save</span>
                </div>
            </div>
            <hr />

            <div className="publisher">
                <img src={channelData?channelData.snippet.thumbnails.default.url:" "} alt="" />
                <div>
                    <p>{api_data?api_data.snippet.channelTitle:"0 likes"}</p>
                    <span>{formatViews(channelData?channelData.statistics.subscriberCount:0)} Subscribers</span>
                </div>
                <button>Subscribe</button>
            </div>

            <div className="description">
                <p>{api_data?api_data.snippet.description.slice(0,250):"Description here"}</p>
                <hr />
                <h4>{api_data?api_data.statistics.commentCount:"0"} Comments</h4>

                {/* rendering the comment associated with the youtube video */}
                {commentData.map((item,index)=>{
                    return(
                        <div key={index} className="comments">
                            <img src={item.snippet.topLevelComment.snippet.authorProfileImageUrl} alt="" />
                            <div>
                                <h3>{item.snippet.topLevelComment.snippet.authorDisplayName} <span>1 day ago</span>
                                <p>{item.snippet.topLevelComment.snippet.textOriginal} </p>
                                <div className="comment-action">
                                    <img src={like} alt="" />
                                    <span>{formatViews(item.snippet.topLevelComment.snippet.likeCount)}</span>
                                    <img src={dislike} alt="" />
                                    <span>23</span>
                                    </div>
                                </h3>
                            </div>
                        </div>
                    )
                })}
                
            </div>
        </div>
    )
}

export default PlayVideo