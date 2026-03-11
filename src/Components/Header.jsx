import React, { useEffect, useState } from 'react'
import { Badge, Container, Form, Nav, Navbar } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { searchProduct } from '../Redux/slice/productSlice'


function Header({ insidehome }) {

  const dispatch = useDispatch()
  const { wishlist } = useSelector(state => state.wishlistReducer)
  const cart=useSelector(state=>state.cartReducer)
  const [wishlistcount, setwishlistcount] =useState(0)
  const[cartCount,setCartCount]=useState(0)


  useEffect(() => {
    setwishlistcount(wishlist.length)
    setCartCount(cart.length)
  },[wishlist,cart])


  return (
    <div>
      <Navbar expand="lg" className="bg-body-tertiary fixed-top">
        <Container>
          <Navbar.Brand>
            <Link to={'/'} style=
              {{
                textDecoration: 'none', fontSize: '30px',
                color: 'black'
              }}><i class="fa-solid 
            fa-truck"></i>E-cart
            </Link>
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="navbarScroll" />
          {insidehome && <Form.Control
            type="search"
            placeholder="Search"
            className="ms-5 w-25"
            onChange={e => dispatch(searchProduct(e.target.value.toLowerCase()))}
            aria-label="Search"
          />}
          <Navbar.Collapse id="navbarScroll">
            <Nav
              className="ms-auto"

            >
              <Nav.Link className='btn btn-outline-light' >
                <Link to={'/wishlist'} style=
                  {{ color: 'black', fontWeight: 'bold', textDecoration: 'none', }}>
                  <i class="fa-solid fa-heart"></i>Wishlist<Badge
                    bg='success rounded ms-2'>{wishlistcount}
                  </Badge>
                </Link>
              </Nav.Link>

              <Nav.Link className='btn btn-outline-light' >
                <Link to={'/cart'} style=
                  {{ color: 'black', fontWeight: 'bold', textDecoration: 'none', }}>
                  <i class="fa-solid fa-cart-arrow-down"></i>Cart<Badge
                    bg='success rounded ms-2'>{cartCount}
                  </Badge>
                </Link>
              </Nav.Link>


              <Nav.Link href="#action2">Link</Nav.Link>

            </Nav>

          </Navbar.Collapse>
        </Container>
      </Navbar>
    </div>
  )
}

export default Header
