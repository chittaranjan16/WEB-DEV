import Student from './component/student'
import Data from './component/data';
import Profilecard from './component/profilecard';

// function App(){
//   return(
//     // <>
//     // <Student  name="rahul"  age = "23" course= "full stack" city="blr "/>

//     // <Student  name="sam"  age = "23" course= "full stack" city="blr "/>

//     // <Student  name="adi"  age = "23" course= "full stack" city="blr "/>
//     // </>


//   //  <>
//   //  {Data.map((profile) => (
//   //       <Profilecard key={profile.name} {...profile} />
//   //     ))}
//   //  </>

  
//   )
// }

// export default App;



function Skills({ skills }) {

    return (
        <div>
            <h2>My Skills</h2>

            {skills.map((skill, index) => (
                <p >{index}. {skill}</p>
            ))}
        </div>
    )

}

function App() {

    const mySkills = ["HTML", "CSS", "JavaScript", "React"];

    return (
        <Skills skills={mySkills} />
    )

}

export default App;