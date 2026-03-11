import React from 'react'
import { Button, Card, Col, Row  } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import Header from '../Components/Header'
import { useDispatch, useSelector } from 'react-redux'
import { removewishlist } from '../Redux/slice/wishlistSlice'
import { addToCart } from '../Redux/slice/cartSlice'



function Wishlist() {
  const { wishlist } = useSelector(state => state.wishlistReducer)
  const dispatch=useDispatch()

  const handleCart=(product)=>{
    dispatch(addToCart(product))
    dispatch(removewishlist(product.id))
  }
  return (
    <>
      <Header />
      <div style={{ marginTop: "100px" }} className='container-fluid'>

        <Row>
          {wishlist.length > 0 ? wishlist.map((product => (
            <Col Col className='m-3'>
              <Card style={{ width: '18rem' }}>
                <Card.Img variant="top" src={product.thumbnail} />
                <Card.Body>
                  <Card.Title>{product.title.slice(0,20)}</Card.Title>
                  <Card.Text>
                    {product.description.slice(0, 20)}...
                  </Card.Text>
                  <div className='d-flex justify-content-between'>
                    <Button className='btn btn-light'  onClick={()=>dispatch(handleCart(product))}><i class="fa-solid fa-cart-arrow-down"></i></Button>
                    <Button className='btn btn-light' onClick={()=>dispatch(removewishlist(product.id))}><i class="fa-solid fa-trash"></i></Button>
                  </div>

                </Card.Body>
              </Card>
            </Col>
          ))) : <div className='text-center'>
            <img src="" alt="" />
            <h1 className='text-danger mt-5'>Your Wishlist Is Empty.... </h1>
          </div>}

        </Row>
      </div >

    </>
  )
}

export default Wishlist
