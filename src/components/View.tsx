import Navbar from "./Navbar"
import '../App.css'
import { Link } from "react-router-dom";

export default function Other()
{
    return(
        <>
        <Navbar/>
        <div className="main-content">
            <Link  className='select-to-watch' to="/images">Images</Link>
                <Link className='select-to-watch' to="/video">Videos</Link>
                    <Link className='select-to-watch' to="/other">Other</Link>
        </div>
        </>
    )
}