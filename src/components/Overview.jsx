import styles from "../css/Overview.module.css";
import OverviewCards from "./OverviewCards";

function Overview(){
    return <div class={styles.overview}>
            <h6 className="mb-3">Overview</h6>
            <OverviewCards/>
        </div>;
}

export default Overview;