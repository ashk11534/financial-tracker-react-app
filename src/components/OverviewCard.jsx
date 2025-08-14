import styles from "../css/OverviewCard.module.css";

function OverviewCard({cardName, cardAmount, styledClass}){
    return <div className={`${styles.overviewCard} ${styles[styledClass]}`}>
                <p className="mb-1">{cardName}</p>
                <h5>{styledClass === 'income' && '+' || styledClass === 'expenses' && '-'}৳ {cardAmount}</h5>
            </div>;
}

export default OverviewCard;