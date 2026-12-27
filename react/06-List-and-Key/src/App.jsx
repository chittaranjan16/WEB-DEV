import './App.css'

function App() {
  const products = [
        { id: 1, name: "Laptop", price: 50000 },
        { id: 2, name: "Mobile", price: 20000 },
        { id: 3, name: "Tablet", price: 15000 }
    ];
  
  const students = ["Rahul", "Amit", "Priya"];




  return (
    <div>
      <h1>----------Products----------</h1>
        {products.map((product) => {
            return (
                <h2>{product.name} : {product.price}</h2>
            );
        })}



        <h1>---------Students----------</h1>
        {students.map((stud , index)=>(
          <h2>{index+1} . {stud}</h2>
        )
            
        )}
    </div>
);
}

export default App
