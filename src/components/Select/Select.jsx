import "./Select.css";

const Select = ({
    label,
    options,
    value,
    onChange,
    name,
}) => {
    return (
        <div className="select-group">

            {label && (
                <label htmlFor={name}>
                    {label}
                </label>
            )}

            <select
                id={name}
                name={name}
                value={value}
                onChange={onChange}
            >
                {
                    options.map((option) => (
                        <option
                            key={option.value}
                            value={option.value}
                        >
                            {option.label}
                        </option>
                    ))
                }
            </select>

        </div>
    );
};

export default Select;