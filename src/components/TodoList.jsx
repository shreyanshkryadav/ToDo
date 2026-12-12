function TodoList(props){
       return (
        <li className="list-item">
            {props.item}
            <span className="icons">
                <button className="icon-delete" type="button" aria-label={`Delete ${props.item}`} onClick={()=>{
                    props.deleteItem(props.index);
                }}>&times;</button>
            </span>
        </li>
    )
}
export default TodoList;