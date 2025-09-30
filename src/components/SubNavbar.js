
const SubNavbar = ({navItem}) => {

    return (
        <li className="nav-item">
            <a className="nav-link" href={`#${navItem.id}`} data-bs-toggle="collapse" data-bs-target="#aboutSubmenu"
               aria-expanded="false">
                {navItem.item}
            </a>
            <i className="fas fa-chevron-down"></i>

            <div className="collapse" id="aboutSubmenu">
                <ul className="list-unstyled">
                    {navItem.subNavbar.map((subItem) => (
                        <li key={subItem.id}>
                            <a className="nav-link sub-nav-link" href={`#${subItem.id}`}>
                                {subItem.item}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </li>
    );
};

export default SubNavbar;