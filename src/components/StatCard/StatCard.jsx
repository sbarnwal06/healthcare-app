import Card from "../Card/Card";

import "./StatCard.css";

const StatCard = ({ title, value }) => {

    return (
        <Card className="stat-card">
            <h3>{title}</h3>
            <h1>{value}</h1>
        </Card>
    );
};

export default StatCard;