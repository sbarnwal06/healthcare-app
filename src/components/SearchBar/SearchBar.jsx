import Input from "../Input/Input";

const SearchBar = ({
    value,
    onChange,
    placeholder = "Search...",
}) => {
    return (
        <Input
            name="search"
            value={value}
            onChange={onChange}
            placeholder={placeholder}
        />
    );
};

export default SearchBar;