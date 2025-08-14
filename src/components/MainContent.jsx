import Header from "./Header";
import styles from '../css/MainContent.module.css';
import Overview from "./Overview";

function MainContent(){
    return <div className={styles.mainContent}>
        <Header/>
        <Overview/>
    </div>;
}

export default MainContent;