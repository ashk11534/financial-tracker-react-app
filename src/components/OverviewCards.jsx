import styles from "../css/OverviewCards.module.css";
import OverviewCard from "./OverviewCard";

function OverviewCards(){

    const overviewCards = [
        {cardName: 'Balance', cardAmount: 4560.00, styledClass:''},
        {cardName: 'Income', cardAmount: 1250.00, styledClass: 'income'},
        {cardName: 'Expenses', cardAmount: 860.00, styledClass: 'expenses'}
    ]

    return <div className={styles.overviewCards}>
                {overviewCards.map(card => {
                    return <OverviewCard key={card.cardName} cardName={card.cardName} cardAmount={card.cardAmount} styledClass={card.styledClass}/>
                })}
            </div>;
}

export default OverviewCards;