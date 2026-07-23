import "./Table.css";

const Table = ({ columns, data }) => {

    return (
        <table className="custom-table">
            <thead>
                <tr>
                    {
                        columns.map((column) => (
                            <th
                                key={column.key}
                            >
                                {column.title}
                            </th>
                        ))
                    }
                </tr>
            </thead>
            <tbody>
                {
                    data.map((item) => (
                        <tr
                            key={item.id}
                        >
                            {
                                columns.map((column) => (
                                    <td
                                        key={column.key}
                                    >
                                        {item[column.key]}
                                    </td>
                                ))
                            }
                        </tr>
                    ))
                }
            </tbody>
        </table>
    );
};

export default Table;