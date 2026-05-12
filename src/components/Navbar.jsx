import {Link} from 'react-router-dom'
function Navbar()
{
    return(<div>< h1 style={{display :'flex',gap:'30px'}}> 
        <Link to="/">Home</Link>
         <Link to="/about">About Us</Link>
        </h1></div>)
}
export default Navbar