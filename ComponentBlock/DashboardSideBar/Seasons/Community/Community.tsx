"use client"
import React, {useState} from "react";
import Post from "./Features/Post";
import CreatePost from "./Features/CreatePost";




const Community = ( )=> {
    const [posts, setPosts] = useState([]);

    const addPost = (newPost) => {
        setPosts([newPost, ...posts]);
    };

    return (
        <div className="surface-ground w-ful">

            <div className="card mb-4" style={{borderTop: "3px solid #633889", borderRadius: "10px"}}>
                <h4>Engaging the Community with New Seasons</h4>
                <p>
                    Stay connected with the Next Naija Couple community by sharing upcoming seasons, complete with key
                    details.
                    For each season, highlight the season title, a brief description, and any special features or events
                    planned.
                    This will not only create anticipation but also keep the community engaged throughout each season.
                    Whether it's exclusive behind-the-scenes content or interactive events, the community will have
                    exciting updates to look forward to for each season!

                </p>
            </div>


            <div className="p-d-flex p-flex-column p-align-center">
                <div className="dashboard p-col-12 p-md-6 p-lg-4">
                    <h4 className="p-text-center">Publish Ads</h4>
                    <CreatePost addPost={addPost}/>
                </div>
            </div>
        </div>
    )
}

export default Community