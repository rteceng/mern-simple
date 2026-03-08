import { Fragment, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";



function Cart({ cartItems, setCartItems }){

    const[complete, setComplete] = useState(false); 

function increaseQty(item){

    if(!item.product) return

    if(item.qty >= item.product.stock) return

    const updatedCart = cartItems.map((i) => {

        if(i.product._id === item.product._id){
            return {...i, qty: i.qty + 1}
        }

        return i
    })

    setCartItems(updatedCart)
}

function decreaseQty(item){

    if(item.qty <= 1) return

    const updatedCart = cartItems.map((i) => {

        if(i.product._id === item.product._id){
            return {...i, qty: i.qty - 1}
        }

        return i
    })

    setCartItems(updatedCart)
}

function removeItem(item){

    const updatedCart = cartItems.filter((i)=>{
        return i.product._id !== item.product._id
    })

    setCartItems(updatedCart);
}

function placeOrder(){
    fetch(import.meta.env.VITE_API_URL + '/order', {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(cartItems)
    }).then(()=>{
        setCartItems([])
        setComplete(true)
        toast.success('product order successfully')
    })
}


return <>

    <Fragment>

    { cartItems.length > 0 ? <div className="container container-fluid">
        <h2 className="mt-5">Your Cart: <b>{cartItems.length}</b></h2>
        
        <div className="row d-flex justify-content-between">
            <div className="col-12 col-lg-8">
                <hr />

            { cartItems.map( (item) => ( <div key={item.product._id} className="cart-item">

                    <div className="row">
                        <div className="col-4 col-lg-3">
                            <img src={item.product.images[0]?.image} alt={item.product.name} height="90" width="115"/>
                        </div>

                        <div className="col-5 col-lg-3">
                            <Link to={"/product/" + item.product._id }>{item.product.name}</Link>
                        </div>


                        <div className="col-4 col-lg-2 mt-4 mt-lg-0">
                            <p id="card_item_price">${item.product.price}</p>
                        </div>

                        <div className="col-4 col-lg-3 mt-4 mt-lg-0">
                            <div className="stockCounter d-inline">
                                <span onClick={()=>{decreaseQty(item)}} className="btn btn-danger minus">-</span>
                                <input type="number" className="form-control count d-inline" value={item.qty} readOnly />

								<span onClick={()=>increaseQty(item)} className="btn btn-primary plus">+</span>
                            </div>
                        </div>

                        <div className="col-4 col-lg-1 mt-4 mt-lg-0">
                            <i id="delete_cart_item" className="fa fa-trash btn btn-danger" onClick={()=>removeItem(item)}></i>
                        </div>
                    </div>
                </div>
            )
            )
            }
            </div>

            <div className="col-12 col-lg-3 my-4">
                <div id="order_summary">
                    <h4>Order Summary</h4>
                    <hr />
                    <p>Subtotal:  <span className="order-summary-values">{cartItems.reduce((acc, items)=>(acc + items.qty), 0) } (Units)</span></p>
                    <p>Est. total: <span className="order-summary-values">{cartItems.reduce((acc, items)=>(acc + items.qty * items.product.price), 0).toFixed(2) }</span></p>
    
                    <hr />
                    <button id="checkout_btn" onClick={placeOrder} className="btn btn-primary btn-block">Place Order</button>
                </div>
            </div>
        </div>
    </div> : ( !complete ?  <h2 className=" text-center mt-5">your cart is empty</h2> 
    : <Fragment><h3 className=" text-center mt-5">Order complete!</h3><p className="text-center">your order complete successfully</p></Fragment>)}

    </Fragment>

    
</>

};

export default Cart;