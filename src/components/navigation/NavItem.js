
const NavItem = ({navItem, activeSection}) =>{

    return (
        <li className="nav-item">
            <a className={`nav-link ${activeSection === navItem.id ? 'active' : ''}`}
               href={`#${navItem.id}`}>
                {navItem.item}
            </a>
        </li>
    );
};

export default NavItem;