import React from "react";
import Navbar from "./Navbar";
import '../App.css'
import Modal from "./Modal";

/*

window.innerHeight: This is the height of the visible content.
document.body.scrollHeight: This is the total height of the entire content, including both the visible and hidden parts.
window.scrollY: Indicates the position that the user has scrolled to.
*/
function Images()
{
const [imageList, setImageList] = React.useState<string[]>();

const [showModal, setShowModal] = React.useState<boolean>(false);
const [imageIndex, setImageIndex] = React.useState<number>(0);

const [errorMsg, setErrorMsg] = React.useState<string>("");

//count the number of images requested, increment number to request next batch of images
//server sends 6 more images back
/*need to send request with number(n) to tell how much image to load,
when scrolled to the bottom of the page, send request for n images again!
  */
const [imageCount, setImageCount] = React.useState<number>(8);

/*
Problem: React would not update the state, 
The imageCount does not get updated when the loadMoreImages gets called,
 inside the function it logs "8", outside always "16"
 Explanation: Because your React.useEffect has an empty dependency array ([]),
  it runs exactly once when the component mounts. At that moment, imageCount is 8.
   The throttle and throttledFunction are created capturing that initial value of 8 forever.
    No matter how many times imageCount updates in state later, 
    your scroll listener is permanently stuck executing a version of throttledFunction that only knows imageCount = 8.
Additionally, inside loadMoreImages, doing setImageCount(imageCount + 6) 
also relies on the old captured value, making it compute 8 + 6 = 14 every time instead of accumulating.
*///Solution:
// 1. Create a reference to keep track of the live image count
const imageCountRef = React.useRef(imageCount);

// Keep the ref in sync with the state updates
React.useEffect(() => {
  imageCountRef.current = imageCount;
}, [imageCount]);

async function getImages(){
    
  const res = await fetch("http://localhost:8080/images", {
  method: "GET",
});
    const results =  await res.json()
    setImageList(results?.files)
  }

  async function loadMoreImages(n: number){
  
    try {
    const response =  await fetch("http://localhost:8080/more_images", {
      method: "POST",
      headers: { 'Content-Type': 'application/json'},
      body: JSON.stringify({number: n})
    });
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
     // console.log("sending reqest for more images")
    const result = await response.json();
    
   // console.log("result: ",result);
   
    setImageList(prevState => prevState?.concat(result?.files))
    //Solution: functional state update?
    setImageCount(prevCount => prevCount + 6);
    //console.log(imageCount)

  } catch (e) {
    //https://stackoverflow.com/questions/54649465/how-to-do-try-catch-and-finally-statements-in-typescript
    if (typeof e === "string") {
        setErrorMsg(e)
    } else if (e instanceof Error) {
        setErrorMsg(e.message)
    }
  }
  }


function displayModal(index:number)
{
  setShowModal(true)
  setImageIndex(index)

}

  React.useEffect(() => {
    getImages()
  },[]);


//user scrolling to the bottom, loads more images
 React.useEffect(()=>{
  //https://medium.com/@alan.nguyen2050/detect-scroll-reaches-the-bottom-acb315824214

    const onscroll = () => {
      const scrolledTo = window.scrollY + window.innerHeight + 10;
    
      const isReachBottom = scrolledTo >= document.body.scrollHeight;
      
      if (isReachBottom){
    
        //loadMoreImages(imageCount);
        
        throttledFunction();
      } 
    };
    window.addEventListener("scroll", onscroll);
    return () => {
      window.removeEventListener("scroll", onscroll);
    };
  }, []);

//prevent scrolling from calling api too frequently
 //https://sid-verma32.medium.com/optimizing-user-interactions-a-guide-to-debouncing-and-throttling-in-javascript-366f682c3dbc
  function throttle(fn:any, limit:number) {
  let inThrottle = false;
  return function() {
    if (!inThrottle) {
      fn.call(arguments);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
  /* Why do i need this, AI?
   return function(...args: any[]) { // Spread arguments properly
    if (!inThrottle) {
      fn.apply(null, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
  
  */
}

const throttledFunction = throttle(() => {
  
   const currentCount = imageCountRef.current;
    //console.log(`loading ${currentCount} imgs...`)
      loadMoreImages(currentCount);
        
}, 3000);

  return(
  <>
    <Navbar/>
    <div className="gallery-container">
       
        <div className="image-gallery">
          
      {/*showModal &&*/ <Modal index={imageIndex} media={imageList} setMedia={setImageList} contentType="images"
                             setShowModal={setShowModal} setIndex={setImageIndex}
                            showModal={showModal} setMediaCount={setImageCount}/> }

          {imageList?.map((image, index) => (
            <div key={"modal"+index}>

              <img className="image" key={index} src={image} alt="img" loading="lazy" 
                    onClick={()=>displayModal(index)/*()=>openModal('modal'+index)*/}/>

                </div>
            )
               )}

        </div>
        <p>{errorMsg}</p>
    </div>
  </>
  )
}

export default Images