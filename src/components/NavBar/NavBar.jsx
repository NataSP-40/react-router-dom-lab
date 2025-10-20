
import { NavLink } from 'react-router-dom';
import styles from './NavBar.module.scss';

const NavBar = () => {
  return (
    <nav className={styles.navBar}>
      <ul>
        <li>
            <NavLink to='/'>Home</NavLink>
        </li>
        <li>
            <NavLink to='/mailboxes'>Mailbox List</NavLink>
        </li>
        <li>
            <NavLink to='/new-mailbox/new'>New Mailbox</NavLink>
        </li>
        <li>
            <NavLink to='/new-letter/new'>New Letter</NavLink>
        </li>
      </ul>
    </nav>
  )
};

export default NavBar;