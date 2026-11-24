import styles from './Header.module.css'
import { Link } from 'react-router'
import SearchBar from '../SearchBar/SearchBar'
export default function Header(){
return <>
<header className={styles.header}>
    <Link to="/" className={styles.logo}>MovieHub</Link>
    <nav>
        <ul className={styles.navList}>
            <li className={styles.navItem}>
                
                <Link to="/discover" className={styles.navLink}>  Discover  </Link>
                
                </li>
                <li className={styles.navItem}>
                
                <Link to="/ganres" className={styles.navLink}>  Ganres  </Link>
                
                </li>
                <li className={styles.navItem}>
                
                <Link to="/collections" className={styles.navLink}>  Collection  </Link>
                
                </li>
        </ul>
    </nav>
    < SearchBar />
</header>

</>
}