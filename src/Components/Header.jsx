import React from "react";
import { Link } from "react-router-dom";
import IMG1 from "../assets/canvasCorner.jpeg";

function Header() {
    return (
        <>
            <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm">
                <div className="container">

                    <Link to="/" className="navbar-brand d-flex align-items-center">
                        <img
                            src={IMG1}
                            alt="Canvas Corner"
                            width="100"
                            height="70"
                            className="rounded-circle me-2" />

                    </Link>

                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarNav">
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav ms-auto">
                            <li className="nav-item">
                                <Link to="/about" className="nav-link">About</Link>
                            </li>

                            <li className="nav-item">
                                <Link to="/gallery" className="nav-link">Gallery</Link>
                            </li>

                             <li className="nav-item">
                                <Link to="/cart" className="nav-link">Cart</Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link" to="/productDetail">Product Detail</Link>
                            </li>

                            <li className="nav-item">
                                <Link to="/contact" className="nav-link">Contact</Link>
                            </li>

                            <li className="nav-item">
                                <Link to="/login" className="nav-link">Admin Login</Link>
                            </li>

                        </ul>
                    </div>
                </div>
            </nav>
        </>
    );
}

export default Header;
