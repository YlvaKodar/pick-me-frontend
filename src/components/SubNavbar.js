
const SubNavbar = ({navItem, activeSection}) => {

    const isActive = navItem.subNavbar?.some(sub => sub.id === activeSection);

    return (
        <li className="nav-item">
            <a className="nav-link" href={`#${navItem.id}`} data-bs-toggle="collapse" data-bs-target="submenu"
               aria-expanded="false">
                {navItem.item}
            </a>
            <i className="fas fa-chevron-down"></i>

            <div className="collapse" id="submenu">
                <ul className="list-unstyled">
                    {navItem.subNavbar.map((subItem) => (
                        <li key={subItem.id}>
                            <a className={`sub-nav-link nav-link ${isActive ? 'active' : ''}`}
                                href={`#${navItem.id}`}>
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