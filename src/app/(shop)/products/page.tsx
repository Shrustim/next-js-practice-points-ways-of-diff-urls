import { NextPage } from 'next'
import Link from 'next/link';

// const fetchProducts = async () => {
//     const response = await fetch('https://jsonplaceholder.typicode.com/todos/1');
//     const data = await response.json();
//     console.log(data);
//     return data;
// };
async function wait(ms: number) {
  console.log("Waiting for", ms, "milliseconds...");
  const response = await fetch('https://jsonplaceholder.typicode.com/todos/1');
   const data = await response.json();
   console.log(data);
   return data;
  return new Promise((resolve) => setTimeout(resolve, ms));
}
const Products: NextPage = async () => {
    // const pro = fetchProducts();
    // console.log("--------------",pro);
    await wait(3000);
    const products = [
        {
            id:1,
            name:"kurkure",
            price:10,
        },
         {
            id:2,
            name:"chips",
            price:20,
        },
    ]
  return <div>
    <h1>Products</h1>
    <ul>
      {products.map((product) => (
        <li key={product.id}>
           
          <h2>{product.name}</h2>
          <p>Price: ${product.price.toFixed(2)}</p> <Link href={`/products/${product.id}`}>
          <button className="linkButtons" type="button">View Details</button>
          </Link>
        </li>
      ))}
    </ul>
    <Link href="/products/1/2/kali">
      <button className="linkButtons" type="button">
        View Product 1 and 2 and kali
      </button>
    </Link>
  </div>
}

export default Products