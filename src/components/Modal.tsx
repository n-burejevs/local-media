import React from "react";
import '../App.css'
import leftArrow from '../assets/left-arrow.png';
import rightArrow from '../assets/right-arrow.png';

interface Props 
{
    index: number
    media: string[] | undefined
    /*imageIndex: number*/
    showModal: boolean
    setShowModal: React.Dispatch<React.SetStateAction<boolean>>
    setIndex: React.Dispatch<React.SetStateAction<number>>
    contentType: string
    /*setDisabledScroll: React.Dispatch<React.SetStateAction<string>>*/
    setMedia: React.Dispatch<React.SetStateAction<string[] | undefined>>
    setMediaCount: React.Dispatch<React.SetStateAction<number>>
}

export default function Modal({index, media, setShowModal, setMedia, setIndex, setMediaCount, contentType, showModal}:Props)
{

    const [imageDisplayed, setImageDisplayed] = React.useState<string>();
      
    React.useEffect(() => {
      //thats how ot console log in ts...
       // image && console.log(image[imageIndex])
        if(media){ 
            setImageDisplayed(media[index])
        }
      
      },[index, media]);

      React.useEffect(() => {
    // 1. Grab the #root element
    const rootElement = document.getElementById('root');
    if (!rootElement) return;

    // 2. Set overflow based on the modal's open status
    if (showModal) {
      rootElement.style.overflow = 'hidden';
      // rootElement.style.overflow = 'scroll'; // Use this if you specifically want to force a scrollbar
    } else {
      rootElement.style.overflow = ''; // Clears the inline style to revert to your CSS default
    }

    // 3. Clean up when the component unmounts or isOpen changes
    return () => {
      if (rootElement) {
        rootElement.style.overflow = '';
      }
    };
  }, [showModal]);

  if (!showModal) return null;


function showPrev()
{
  //console.log(index);
  if(index>=1) setIndex(prevState => prevState-1)

}
function showNext()
{
  //console.log(index);
  if(media){
     if(index<media?.length-1) setIndex(prevState => prevState+1)

  }
}
function closeModal()
{
  setShowModal(false)
}

  async function deleteItem(fname: string)
{
  let fileNameStart = 0;
  for(let i=0; i<fname.length; i++)
  {
    if(fname[i] == '/') fileNameStart=i;
  }
      let fileName = fname.substring(fileNameStart+1)
      console.log(fileName)
  try {
    //contentType is 'videos' or 'images', so you can delete from videos folder and images too
    const response =  await fetch("http://localhost:8080/"+contentType+"/"+fileName, {
      method: "DELETE",
      //do i need this line?
      headers: { 'Content-Type': 'application/json'},
    });
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    
    console.log("result: ",result);
   //check the response, if ok, then delete in the frontend
    //setMedia(images => images?.filter((img)=> img != fname))
    //setMediaCount(prevCount => prevCount -1);

  } catch (e) {
    //https://stackoverflow.com/questions/54649465/how-to-do-try-catch-and-finally-statements-in-typescript
    if (typeof e === "string") {
        console.log(e)
    } else if (e instanceof Error) {
        console.log(e.message)
    }
  }
  closeModal()
}


    return(
        <>

      <div id={"modal"+index} className="modal">
            <span className="close" onClick={closeModal}>X</span>
            {media && <button className="btn-delete" onClick={()=>deleteItem(media[index])}>Delete</button>}
              <button className="prev-btn">
                <img className="btn-image" 
                    onClick={showPrev} src={leftArrow} alt="prev"/>
              </button>
                   
            {contentType=="images" ? media && <img src={imageDisplayed} alt="modal image" className="modal-content"/> : ""}

            {contentType=="videos" ? media && <video className="modal-content" controls> <source src={media[index]} type="video/mp4" /> </video> : ""}

              <button className="next-btn">
                  <img className="btn-image" src={rightArrow} alt="next"
                      onClick={showNext}/>
              </button>
        </div>
       
        </>
    )
}