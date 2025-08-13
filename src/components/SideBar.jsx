import { MdHomeFilled } from "react-icons/md";
import { GrTransaction } from "react-icons/gr";
import { RiPieChartFill } from "react-icons/ri";
import { IoSettingsSharp } from "react-icons/io5";
import styles from "../css/SideBar.module.css";

function SideBar(){
    return <div className={styles.sidebar}>
        <p className={styles.sideBarItem}><MdHomeFilled /> <span>Home</span></p>
        <p className={styles.sideBarItem}><GrTransaction /> <span>Transactions</span></p>
        <p className={styles.sideBarItem}><RiPieChartFill /> <span>Budgets</span></p>
        <p className={styles.sideBarItem}><IoSettingsSharp /> <span>Settings</span></p>
    </div>;
}

export default SideBar;