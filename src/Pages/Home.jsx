import React, { useEffect } from 'react'
import { Button, Card, Col, Row, Spinner } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import Header from '../Components/Header'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../Redux/slice/productSlice'
import { addTowishlist } from '../Redux/slice/wishlistSlice'
import { addToCart } from '../Redux/slice/cartSlice'


function Home() {

  const dispatch = useDispatch()
  const { allProducts, loading, error } = useSelector(state => state.ProductReducer)
  // console.log(error);
  
  const { wishlist } = useSelector(state => state.wishlistReducer)
  const cart =useSelector(state=>state.cartReducer)


  useEffect(() => {
    dispatch(fetchProducts())
  }, [])

  // console.log(allProducts);

  const handleWishlist = (product) => {
    const existingProduct = wishlist.find(item => item.id == product.id)

    if (existingProduct) {
      alert("item already exist")
    } else {
      dispatch(addTowishlist(product))
      alert("item added ")
    }
  }

  const handleCart=(product)=>{
    const existingProduct=cart.find(item=>item.id==product.id)
    if(existingProduct){
      dispatch(addToCart(product))
      alert("items added")
    }else{
      dispatch(addToCart(product))
      alert("item added")

    }
  }


  return (
    <>
      <Header insidehome />
      <div style={{ marginTop: "100px" }} className='container-fluid'>
        {loading ? <div className='text-center mt-5'>
          <Spinner animation="border" variant='info' />;
        </div> :

          <Row>
            {allProducts.length > 0 ? allProducts.map(product => (
              <Col className='m-3'>
                <Card style={{ width: '18rem' }} key={product.id}>
                  <Link to={`/view/${product.id}`}>   <Card.Img variant="top" src={product.thumbnail} /></Link>
                  <Card.Body>
                    <Card.Title className='text.warning'>{product.title}</Card.Title>
                    <Card.Text>
                      {product.description.slice(0, 20)}...
                    </Card.Text>
                    <div className='d-flex justify-content-between'>
                      <Button onClick={() => handleWishlist(product)} className='btn btn-light'><i class="fa-solid fa-heart"></i></Button>
                      <Button onClick={()=>handleCart(product)} className='btn btn-light'><i class="fa-solid fa-cart-arrow-down"></i></Button>
                    </div>

                  </Card.Body>
                </Card>
              </Col>
            )) : null}
          </Row>}

      </div>
    </>
  )
}

export default Home
