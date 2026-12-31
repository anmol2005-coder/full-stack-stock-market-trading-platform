import {useState} from "react";
import {Link} from "react-router-dom";


function Menu(){
    const [selectedMenu, setSelectedMenu] = useState(0);
    const [isProfileDropdownOpen, setIsProfileDropDownOpen] = useState(false);

    // Changes Top-right profile badge
    const username = localStorage.getItem("username") || "USERID";
    const initials = username.slice(0, 2).toUpperCase();

    const handleMenuClick = (index)=>{
        setSelectedMenu(index);
    }

    const handleProfileClick = (index)=>{
        setIsProfileDropDownOpen(!isProfileDropdownOpen);
    }   

    // To get exit out from dashboard

    const handleExitDashboard = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("username");
        window.location.href = `${import.meta.env.VITE_FRONTEND_URL}/signup`;
    };

    const menuClass = "menu";
    const activeMenuClass = "menu selected";


    return(
        <div className="menu-container">
            <img src="/logo.png" style={{width : "50px"}}/>
            <div className="menus">
                <ul>
                    <li>
                        <Link style={{textDecoration : "none"}} to="/" onClick={()=>handleMenuClick(0)}>
                            <p className={selectedMenu===0 ? activeMenuClass : menuClass}>Dashboard</p>
                        </Link>
                    </li>   
                    <li>
                        <Link style={{textDecoration : "none"}} to="/orders" onClick={()=>handleMenuClick(1)}>
                            <p className={selectedMenu===1 ? activeMenuClass : menuClass}>Orders</p>
                        </Link>
                    </li>
                    <li>
                        <Link style={{textDecoration : "none"}} to="/holdings" onClick={()=>handleMenuClick(2)}>
                            <p className={selectedMenu===2 ? activeMenuClass : menuClass}>Holdings</p>
                        </Link>
                    </li>
                    <li>
                        <Link style={{textDecoration : "none"}} to="/positions" onClick={()=>handleMenuClick(3)}>
                            <p className={selectedMenu===3 ? activeMenuClass : menuClass}>Positions</p>
                        </Link>
                    </li>
                    <li>
                        <Link style={{textDecoration : "none"}} to="/funds" onClick={()=>handleMenuClick(4)}>
                            <p className={selectedMenu===4 ? activeMenuClass : menuClass}>funds</p>
                        </Link>
                    </li>
                    <li>
                        <Link style={{textDecoration : "none"}} to="/apps" onClick={()=>handleMenuClick(5)}>
                            <p className={selectedMenu===5 ? activeMenuClass : menuClass}>Apps</p>
                        </Link>
                    </li>
                    <li>
                        <p className={menuClass} onClick={handleExitDashboard} style={{ cursor: "pointer" }}>Exit Dashboard</p>
                    </li>                 
                </ul>
                <hr/>   
                <div className="profile" onClick={handleProfileClick}>
                    <div className="avatar">{initials}</div>
                    <p className="username">{username}</p>
                </div>
            </div>
        </div>
    );
}

export default Menu;