import Card from "./component/card";
import Data from "./component/members";

function App(){

  return(
    <div className="member-container">
        {Data.map((member) => (
          <Card
            img={member.img}
            username = {member.username}
            time={member.time}
          />
        ))}
      </div>
  )

}

export default App;