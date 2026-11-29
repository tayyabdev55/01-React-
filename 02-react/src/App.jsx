
import './App.css'

function App() {
  const arr = [
    {
      id: 1,
      name: "Ali Khan",
      age: 18,
      course: "Web Development",
      city: "Karachi"
    },
    {
      id: 2,
      name: "Sara Ahmed",
      age: 20,
      course: "Graphic Design",
      city: "Lahore"
    },
    {
      id: 3,
      name: "Ahmed Raza",
      age: 19,
      course: "React JS",
      city: "Islamabad"
    },
    {
      id: 4,
      name: "Ayesha Malik",
      age: 21,
      course: "Web Development",
      city: "Karachi"
    }
  ];

  return (
    <div className="container"> 
         <h1>Student Directory</h1>

      <div className="list">
        {arr.map((Student)=> (
           <div className="card">
            <h2>{Student.name}</h2>

            <p><strong>Course: </strong>{Student.course}</p>
            <p><strong>Age: </strong>{Student.age}</p>
            <p><strong>City</strong> {Student.city}</p>
  

           </div>
        ))}
      </div>
    </div>

  )
}

export default App;
