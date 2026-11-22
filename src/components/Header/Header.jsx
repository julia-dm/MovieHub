import styles from './Header.module.css'
export default function Header(){
return <>
<header className={styles.header}>
    <span className={styles.logo}>MovieHub</span>
    <nav>
        <ul className={styles.navList}>
            <li className={styles.navItem}><a 
             className={styles.navLink}href="">Discover</a></li>
            <li className={styles.navItem}><a  className={styles.navLink}
             href="">Ganres</a></li>
            <li className={styles.navItem}><a  className={styles.navLink}href="">Collections</a></li>
        </ul>
    </nav>
</header>

</>
}