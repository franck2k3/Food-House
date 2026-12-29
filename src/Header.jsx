
function Header() {
    return (
        <header className="header">

            <h1 className="logo">
                🍴 Food<span>House</span>
            </h1>

            <nav className="navbar">
                <ul>
                    <li>
                        <a href="#" className="active">Home</a>
                    </li>

                    <li>
                        <a href="#">About</a>
                    </li>

                    <li>
                        <a href="#">Service</a>
                    </li>

                    <li>
                        <a href="#" className="contact-btn">
                            Contact
                        </a>
                    </li>
                </ul>
            </nav>

        </header>
    );
}

export default Header;