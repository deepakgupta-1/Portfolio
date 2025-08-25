const List=({items})=>{
    return(
        <>
        <ul className="list-disc ml-5 list-inside text-gray-700">
        {items.map((item)=>{return <li key={item}>{item}</li>})}
        </ul>
        </>


    );
};

export default List;