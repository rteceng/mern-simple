import { useState, useEffect  } from "react";
import { useParams } from "react-router-dom";
import {toast} from 'react-toastify'


function ProductDetail({cartItems, setCartItems}){

    const [qty, setQty] = useState(1);
    const [product, setProduct] = useState(null);
    const {id} = useParams();

    useEffect(()=>{
        fetch(import.meta.env.VITE_API_URL + '/product/' + id)
            .then(res => res.json())
            .then(res => setProduct(res.product))
    }, []);

    function increaseQty(){
        if(!product){return}
        if(product.stock == qty){ return }
        setQty((pre) => pre +1 )
    }

    function degreasQty(){
        if(qty > 1){
        setQty( (pre) => pre -1)
        }
    }

    function addItems(){
        const itemExist = cartItems.find((item)=> item.product._id == product._id)
        if(!itemExist){
        const newItem = {product, qty}
        setCartItems( (state)=>[...state, newItem] )
        toast.success('product added successfully')
        }
    }

    return <>
    
    {product &&  <div className="container container-fluid">
            <div className="row f-flex justify-content-around">
                <div className="col-12 col-lg-5 img-fluid" id="product_image">
                    <img src={product.images[0].image} alt="sdf" height="400" width="400"/>
                </div>

            <div className="col-12 col-lg-5 mt-5">
                <h3>{product.name}</h3>
                <p id="product_id">{product._id}</p>

                <hr/>

                <div className="rating-outer">
                    <div className="rating-inner" style={{width : product.ratings / 5*100 }}></div>
                </div>

                <hr/>

                <p id="product_price">${product.price}</p>
                <div className="stockCounter d-inline">
                    <span className="btn btn-danger minus" onClick={degreasQty}>-</span>

                    <input type="number" className="form-control count d-inline" value={qty} readOnly />

                    <span className="btn btn-primary plus" onClick={increaseQty}>+</span>
                </div>
                 <button type="button" id="cart_btn" disabled={product.stock == 0} className="btn btn-primary d-inline ml-4" onClick={addItems}>Add to Cart</button> 

                <hr/>

                <p>Status: <span id="stock_status" className={product.stock > 0 ? 'text-success' : 'text-danger' }>{product.stock > 0 ? 'In stock' : 'Out of stock'}</span></p>

                <hr/>

                <h4 className="mt-2">Description:</h4>
                <p>{product.description}</p>
                <hr/>
                <p id="product_seller mb-3">Sold by: <strong>{product.seller}</strong></p>
				
                <div className="rating w-50"></div>
						
            </div>

        </div>

    </div>}
    
    </>
};

export default ProductDetail;