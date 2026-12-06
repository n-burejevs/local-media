import './App.css'
import Navbar from './components/Navbar'
import { MaterialSymbol } from "@react-md/core/icon/MaterialSymbol"
import './reactmd.scss'

import { Link } from "react-router-dom";


/*
I need to unite both videos.tsx and images.tsx?
*/
function App() {
  //file size, restrict file types before submission ???? <- needs to be controlled
  function uploadFiles(e: React.FormEvent<HTMLFormElement>)
  {
    e.preventDefault();
// 1. Create a FormData object from the form element
    const formData = new FormData(e.currentTarget);
    console.log(formData)
      console.log(formData.values)
    if(formData.entries.length == 0) {
      sendFile(formData);

    }
    else console.log("not trying to send")
    


  }

  async function sendFile(formData: FormData){
        //const res = await fetch("http://localhost/react-commerce/uploader.php", {
        const res = await fetch("http://localhost:8080/upload", {
      method: "POST",
      //headers: {'Content-Type': 'application/json'},
      body: formData,
      //???
      credentials: 'include'

    });
    const results =  await res.json();

    console.log(results);
  } 

 /*
 If you need to validate the file size, restrict file types before submission,
  or show an image preview to the user immediately after they select it,
  you should track the files in local state.
 
 */ 
/*
  export default function FileUploadStateForm() {
  // TypeScript type for file state can be FileList or null
  const [selectedFiles, setSelectedFiles] = useState<FileList | null>(null);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    // e.target.files contains the selected files
    if (e.target.files) {
      setSelectedFiles(e.target.files);
    }
  }

  function uploadFiles(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!selectedFiles || selectedFiles.length === 0) {
      alert('No files selected!');
      return;
    }

    // Prepare data for sending
    const formData = new FormData();
    
    // Append files to formData
    Array.from(selectedFiles).forEach((file) => {
      formData.append('files', file);
    });

    console.log('Files ready to upload:', selectedFiles);
    // Send formData to your API here...
  }

  return (
    <form className="select-to-upload-container" onSubmit={uploadFiles}>
      <input 
        type="file" 
        multiple 
        onChange={handleFileChange} 
      />
      <button type="submit">Upload</button>
    </form>
  );
}
*/

  return (
    <>
    <Navbar/>
    <div className='main-content'>
      <div className='select-to-watch'>
        <p className='watch-upload-txt'><Link to="/view">Watch</Link></p>
          <MaterialSymbol className='icon' name="preview" />
      
        {/*<div>Click to watch</div>*/}
       
      </div>
      
      <form className='select-to-upload-container' 
      encType='multipart/form-data' onSubmit={(e: React.FormEvent<HTMLFormElement>)=>uploadFiles(e)}>

          <label>Multi file</label>
          <input className='file-input' type='file' multiple name='multipleFilesInput'/>
          <label>Single file</label>
          <input className='file-input' type="file" name="singleFileInput" />
          <div className='select-to-upload'>
              <button type='submit'><p className='watch-upload-txt'>Upload </p></button>
              {/*<MaterialSymbol className='icon' name="upload_file" />*/}
          </div>
      </form>
      
    </div>

    
    </>
  )
}

export default App
