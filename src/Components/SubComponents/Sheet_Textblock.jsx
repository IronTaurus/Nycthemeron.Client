const Textblock = (props) => {
    return(
        <div className="text-sm">
            <div className="text-label">{props.title}:</div>
            <textarea className=''/>
        </div>
    )
}

export default Textblock;