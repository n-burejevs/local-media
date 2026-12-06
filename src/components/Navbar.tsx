import { Link } from "react-router-dom";
import React/*, { type MouseEvent }*/ from "react";
import List from "./List";

export default function Navbar()
{

    const [open, setOpen] = React.useState<boolean>(false);

    const toggleOpen = () =>
    {
        setOpen(prevstate => !prevstate)
    }


    let container = React.createRef<HTMLDivElement>();
    function handleClickOutside(event:any){
        if(
            container.current! &&
            !container.current.contains(event.target)
          ) {
              setOpen(false);
            }
    }

    /*Hide dropdown when clicked outside of it*/
    
     React.useEffect(() => {
      document.addEventListener("mousedown", handleClickOutside);
       return () => { 
        document.removeEventListener("mousedown", handleClickOutside);
      };}, [open]);

    return(
        <>
        <div className="navbar">
        Local media

        <span ><Link className="hover-nicely" to="/">Home</Link></span>

        <div className="list-container" ref={container}>
         <div onClick={toggleOpen} className="hover-nicely">View files</div>
            {open && <List/>}
        </div>
       
        </div>
        </>
    )
}