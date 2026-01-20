import React, { useContext, useState } from 'react';
import './Navbar.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../context/StoreContext';
import { Link } from 'react-router-dom';

const Navbar = ({ setShowLogin }) => {
    const [menu, setMenu] = useState("home");
    const [showMenu, setShowMenu] = useState(false);
    const [searchInput, setSearchInput] = useState("");
    const { getTotalCartItems, token, setToken, user } = useContext(StoreContext);

    const handleLogout = () => {
        setToken("");
        localStorage.removeItem("token");
    };

    const toggleMenu = () => {
        setShowMenu(!showMenu);
    };

    const handleMenuClick = (item) => {
        setMenu(item);
        setShowMenu(false);
    };

    return (
        <div className='navbar'>
            <Link to="/">
                <img src={assets.logo} alt="logo" className="logo" />
            </Link>
            
            {/* Desktop Menu */}
            <ul className="navbar-menu">
                <li onClick={() => handleMenuClick("home")} className={menu === "home" ? "active" : ""}><Link to="/">Home</Link></li>
                <li onClick={() => handleMenuClick("menu")} className={menu === "menu" ? "active" : ""}><Link to="/menu">Menu</Link></li>
                <li onClick={() => handleMenuClick("contact-us")} className={menu === "contact-us" ? "active" : ""}><Link to="/contact">Contact Us</Link></li>
            </ul>

            {/* Search Bar */}
            <div className="navbar-search">
                <input 
                    type="text" 
                    placeholder="Search dishes..."
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    className="search-input"
                />
                <img src={assets.search_icon} alt="search" className="search-icon" />
            </div>

            <div className="navbar-right">
                <Link to="/cart" className="cart-link">
                    <div className="navbar-search-icon">
                        <img src={assets.basket_icon} alt="cart" />
                        {getTotalCartItems() > 0 && <div className="dot">{getTotalCartItems()}</div>}
                    </div>
                </Link>

                {!token ? (
                    <button onClick={() => setShowLogin(true)} className="signin-btn">Sign In</button>
                ) : (
                    <div className="navbar-profile">
                        <img src={assets.profile_icon} alt="profile" className="profile-icon" />
                        <ul className="navbar-profile-dropdown">
                            <li>
                                <img src={assets.bag_icon} alt="orders" /> 
                                <p>My Orders</p>
                            </li>
                            <hr />
                            <li>
                                <p className="user-name">{user?.name || 'User'}</p>
                            </li>
                            <hr />
                            <li onClick={handleLogout} className="logout-item">
                                <img src={assets.logout_icon} alt="logout" /> 
                                <p>Logout</p>
                            </li>
                        </ul>
                    </div>
                )}

                {/* Mobile Menu Toggle */}
                <div className="hamburger" onClick={toggleMenu}>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>

            {/* Mobile Menu */}
            {showMenu && (
                <div className="navbar-mobile-menu">
                    <ul>
                        <li onClick={() => handleMenuClick("home")}><Link to="/">Home</Link></li>
                        <li onClick={() => handleMenuClick("menu")}><Link to="/menu">Menu</Link></li>
                        <li onClick={() => handleMenuClick("contact-us")}><Link to="/contact">Contact Us</Link></li>
                    </ul>
                </div>
            )}
        </div>
    )
}

export default Navbar
