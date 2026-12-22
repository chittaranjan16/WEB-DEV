function profilecard(props){

    return(
        <div>
            <h1>NAME : {props.name}</h1>
            <h1>PROFESSION : {props.profession}</h1>
            <h1>LOCATION : {props.location}</h1>
            <h1>SKILL : {props.skills}</h1>
            <h1>Available : {props.isAvailable}</h1>
            <h1>--------------------------------------------</h1>
        </div>
    )
}

export default profilecard;