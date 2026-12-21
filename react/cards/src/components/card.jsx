function card(props){

    return(
        <div className="concert-card">
      <img
        src={props.image}
        alt="Concert"
      />

      <div className="card-content">
        <h2>{props.artist}</h2>

        <div className="tags">
          <span>LIVE CONCERT</span>
          <span>•</span>
          <span>{props.tags}</span>
        </div>

        <div className="date">
          <p>DATE</p>
          <h3>{props.date}</h3>
        </div>

        <div className="details">
          <div>
            <p>TIME</p>
            <h4>{props.time}</h4>
          </div>

          <div>
            <p>LOCATION</p>
            <h4>{props.location}</h4>
          </div>
        </div>
      </div>
    </div>
    )
}


export default card