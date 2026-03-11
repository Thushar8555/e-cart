import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../Components/Header'
import { useSelector } from 'react-redux'
import { decrement, emptyCart, increment, removeCart } from '../Redux/slice/cartSlice'
import { useDispatch } from 'react-redux'






function Cart() {
  const cart = useSelector(state => state.cartReducer)
  const[total,setTotal]=useState(0)
  const dispatch=useDispatch()

  useEffect(()=>{
    if(cart.length>0){
      setTotal(cart.map(product=>product.totalPrice).reduce((p1,p2)=>p1+p2))
    }else{
      setTotal(0)
    }
  },[cart])

  return (
    <div>
      <Header />
      <div style={{ marginTop: "100px" }}>
        {cart.length > 0 ? (
          <div className='container-fluid row w-120'>
            <div className='col-lg-1'></div>
            <div className='col-lg-6'>
              <div className='card rounded mt-3 p-3'>
                <table>
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Title</th>
                      <th>Image</th>
                      <th>Quantity</th>
                      <th>Price</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cart.map((product, index) => (
                      <tr>
                        <td>{index + 1}</td>
                        <td>{product.title}</td>
                        <td><img src={product.thumbnail} alt="" /></td>
                        <td>
                          <button onClick={()=>dispatch(decrement(product.id))}  className='btn btn-dark border-0 py-0 text-danger fs-3 fw-bolder'>-</button>
                          <input className='text-center' value={product.quantity} readOnly type="text" style={{ width: "20%" }} />
                          <button onClick={()=>dispatch(increment(product.id))} className='btn btn-dark border-0 py-0 text-success fs-3 fw-bolder'>+</button>
                        </td>
                        <td>{product.totalPrice}</td>
                        <td>
                          <button onClick={()=>dispatch(removeCart(product.id))} className='btn'>
                            <i class="fa-solid fa-trash"></i>
                          </button>
                        </td>
                      </tr>


                    ))}
                  </tbody>
                </table>
                <div className='d-flex justify-content-between mt-1'>
                  <button onClick={()=>dispatch(emptyCart())} className='btn btn-danger'>Empty cart</button>
                  <Link to={'/'} className='btn btn-warning'>Shop more</Link>
                </div>
              </div>
            </div>
            <div className='col-lg-4'>
              <div className='card shadow p-5'>
                <h1>Cart Summary</h1>
                <h2>Total Products: <span>{cart.length}</span></h2>
                <h3>Total Price: <span className='text-danger'>{total}</span></h3>
              </div>
              <div className='d-grid m-2'>
                <button className='btn btn-success'>Chekout</button>
              </div>
            </div>
            <div className='col-lg-1'></div>
          </div>

        )
          : <div>
            <h1>Your Cart is empty..</h1>
          </div>}

      </div>
    </div>
  )
}

export default Cart