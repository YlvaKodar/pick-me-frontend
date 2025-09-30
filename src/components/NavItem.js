
const NavItem = ({navItem, activeSection}) =>{
    console.log(`NavItem ${navItem.id}: activeSection=${activeSection}, match=${activeSection === navItem.id}`);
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