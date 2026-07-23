import "./EmptyState.css";

const EmptyState = ({
    message = "No Data Found",
}) => {
    return (
        <div className="empty-state">
            <h3>{message}</h3>
        </div>
    );
};

export default EmptyState;