import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';
import '../stylesheets/nav-bar.css';
import logo from '../assets/mesmers-muse-records-two-tier-600dpi.png'
import navLogo from '../assets/mesmers-muse-records-stacked-final.png'
import { HashLink as Link } from 'react-router-hash-link';
//https://getbootstrap.com/docs/5.3/components/navbar/#offcanvas

function collapseNavbar() {
    const navbarToggler = document.querySelector('.navbar-toggler');
    const offcanvasNavbar = document.getElementById('offcanvasNavbar');

    if (offcanvasNavbar.classList.contains('show')) {
        navbarToggler.click();
    }
}

export function NavBar() {
    const [count, setCount] = useState(0)

    return (
        <>
            <div id='nav-bar'>
                <nav className="navbar bg-body-tertiary fixed-top object-fit-cover" data-bs-theme='dim'>
                    <div className="container-fluid">
                        <div className="container-logo">
                            <Link className="navbar-brand" to='/mesmers-muse'>
                                <img id='nav-bar-logo' className='d-lg-inline-block align-text-top rounded' src={logo} alt="Mesmer's Muse"/>
                            </Link>
                        </div>
                        <button className="navbar-toggler" type="button" data-bs-toggle="offcanvas"
                                data-bs-target="#offcanvasNavbar" aria-controls="offcanvasNavbar"
                                aria-label="Toggle navigation">
                            <span className="navbar-toggler-icon"></span>
                        </button>
                        <div className="offcanvas offcanvas-end" tabIndex="-1" id="offcanvasNavbar"
                             aria-labelledby="offcanvasNavbarLabel">
                            <div className="offcanvas-header">
                                <img src={navLogo} alt="Brand Logo" height="100" className="d-inline-block align-text-top"/>
                                <button type="button" className="btn-close" data-bs-dismiss="offcanvas"
                                        aria-label="Close"></button>
                            </div>
                            <div className="offcanvas-body">
                                <ul className="navbar-nav justify-content-end flex-grow-1 pe-3">
                                    <li className="nav-item" onClick={collapseNavbar}>
                                        <Link className="nav-link active" aria-current="page" to='/mesmers-muse'>About Us</Link>
                                    </li>
                                    <li className="nav-item" onClick={collapseNavbar}>
                                        <Link className="nav-link disabled" to='/mesmers-muse'>Get Connected!</Link>
                                    </li>
                                    <li className="nav-item dropdown">
                                        <Link className="nav-link dropdown-toggle" to='#' role="button"
                                           data-bs-toggle="dropdown" aria-expanded="false">
                                            Artists Label
                                        </Link>
                                        <ul className="dropdown-menu">
                                            <li onClick={collapseNavbar}><Link className="dropdown-item" to='/mists-of-avery'>Mists Of Avery</Link></li>
                                            <li>
                                                <hr className="dropdown-divider"/>
                                            </li>
                                            <li><a className="dropdown-item nav-item disabled" href="#" >More Coming Soon!</a></li>
                                        </ul>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </nav>
            </div>
        </>
    )
}