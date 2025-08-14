import { LuCircleUser } from "react-icons/lu";
import styles from "../css/Header.module.css";
function Header(){
    return <div className={styles.header}>
                <h4 className={styles.headerTitle}>Personal Finance Tracker</h4>
                <div className={styles.headerFilterAndUser}>
                    <select className={styles.headerFilter}>
                        <option value="this_month">This month</option>
                    </select>
                    <div className={styles.headerUser}><LuCircleUser size={25}/></div>
                </div>
            </div>;
}

export default Header;