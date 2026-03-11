import React, { useEffect, useState } from 'react'
import { Button } from 'react-bootstrap'
import Header from '../Components/Header'
import { useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addTowishlist } from '../Redux/slice/wishlistSlice'
import { addToCart } from '../Redux/slice/cartSlice'







function View() {


  const dispatch = useDispatch()
  const { id } = useParams()// used to get path related information from url
  const [product, setproduct] = useState({})
  const { wishlist } = useSelector(state => state.wishlistReducer)
   const cart =useSelector(state=>state.cartReducer)


  useEffect(() => {
    const allProducts = JSON.parse(localStorage.getItem("allproducts"))
    setproduct(allProducts.find(item => item.id == id))
  }, [])


  const handleWishlist = (product) => {
    const existingProduct = wishlist.find(item => item.id == product.id)

    if (existingProduct) {
      alert("item already exist")
    } else {
      dispatch(addTowishlist(product))
      alert("item added ")
    }
  }


  const handleCart = (product) => {
    const existingProduct = cart.find(item => item.id == product.id)
    if (existingProduct) {
      dispatch(addToCart(product))
      alert("items added")
    } else {
      dispatch(addToCart(product))
      alert("item added")

    }
  }


  return (
    <div>
      <Header />
      <div style={{ marginTop: "200px" }}>
        <div className='row w-100 container'>
          <div className='col-lg-4 mt-5 overflow-hidden '>
            <img src={product.thumbnail} alt="" />
          </div>
          <div className='col-lg-2'></div>
          <div className='col-lg-6 mt-5'>
            <p>pid:{product.id}</p>
            <h1>{product.title}</h1>
            <p>{product.discription}</p>
            <h3>Price:<span className='text-danger'>{product.price}</span></h3>
            <div className='d-flex justify-content-between'>
              <Button onClick={() => handleWishlist(product)} className='btn btn-light'><i class="fa-solid fa-heart"></i>Wishlist

              </Button>
              <Button onClick={() => handleCart(product)} className='btn btn-light'><i class="fa-solid fa-bag-shopping"></i></Button>

            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default View
