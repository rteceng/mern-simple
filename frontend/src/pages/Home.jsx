import { Fragment, useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';
import { useSearchParams } from 'react-router-dom';

function Home(){

  const [products, setProducts] = useState([]);
  const [searParams, setSearchParams] = useSearchParams()
  
  useEffect(()=>{
    fetch(import.meta.env.VITE_API_URL + '/products?' + searParams)
      .then(res => res.json())
      .then(res => setProducts(res.products))
  }, [searParams]);

  return (
    <Fragment>

      <section id="products" className="container mt-5">
        <div className="row">
          
          {products.map(product => (
            <ProductCard key={product._id} product={product}/>
          ))}

        </div>
      </section>

    </Fragment>
  );
}

export default Home;