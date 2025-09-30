
const NavItem = ({navItem}) =>{

    return (
        <li className="nav-item">
            <a className="nav-link js-scroll-trigger" href={`#${navItem.id}`}>
                {navItem.item}
            </a>
        </li>
    );
};

export default NavItem;