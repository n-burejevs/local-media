import React from "react";
import Navbar from "./Navbar";
import Modal from "./Modal";

function Videos()
{
const [videoList, setVideoList] = React.useState<string[]>();

const [showModal, setShowModal] = React.useState<boolean>(false);
const [videoIndex, setVideoIndex] = React.useState<number>(0);

const [videoCount, setVideoCount] = React.useState<number>(8);

async function getVideos(){
    
  const res = await fetch("http://localhost:8080/videos", {
  method: "GET",
});
    const results =  await res.json()
    setVideoList(results?.files)
  }

function displayModal(index:number)
{
  //setShowModal(true)
  setVideoIndex(index)

}


  React.useEffect(() => {
    getVideos()
  },[]);
console.log(videoList);
  return(
  <>
    <Navbar/>
    <div className="gallery-container">
       
        <div className="image-gallery">
          
      {/*showModal && */<Modal index={videoIndex} media={videoList} contentType="videos"
                             setShowModal={setShowModal} setIndex={setVideoIndex}
                            showModal={showModal} setMedia={setVideoList}
                            setMediaCount={setVideoCount}
                             />}

          {videoList?.map((vid, index) => (
            <div key={"modal"+index} className="vid-container">

                <video className="video-single" onClick={()=>displayModal(index)}>

                <source src={vid} type="video/mp4" />

                Download the video.
   
                <a href={vid}>MP4</a>

                </video>

                </div>
            )
               )}

        </div>
    </div>
  </>
  )
}

export default Videos