import {useState} from "react";

const SubNavbar = ({navItem, activeSection}) => {

    const isActive = navItem.subNavbar?.some(sub => sub.id === activeSection);
    const [isOpen, setIsOpen] = useState(false);
    const submenuId = `submenu-${navItem.id}`;

    return (
        <li className="nav-item">
            <a className={`nav-link ${isActive ? 'active' : ''}`}
            href={`#${navItem.id}`}

               onClick = {(e) => {
                   e.preventDefault();
                   setIsOpen(!isOpen)
               }}

               aria-expanded={isOpen}
               aria-controls={submenuId}

               >
                {navItem.item}
                <i className="fas fa-chevron-right"></i>
            </a>


            <div className={`collapse ${isOpen ? 'show' : ''}`} id={submenuId}>
                <ul className="list-unstyled">
                    {navItem.subNavbar.map((subItem) => (
                        <li key={subItem.id}>
                            <a className={`sub-nav-link nav-link ${activeSection === subItem.id ? 'active' : ''}`}
                                href={`#${subItem.id}`}>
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