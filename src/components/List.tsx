import { Link } from "react-router-dom";

export default function List()
{
    return(
        <>
            <div className="item-list">
                <div className="link-container">
                   <Link to="/images">Images</Link>
                </div>
                <div className="link-container">
                    <Link to="/video">Videos</Link>
                </div>
                <div className="link-container">
                    <Link to="/other">Other</Link>
                </div>
            </div>
        </>
    )
}