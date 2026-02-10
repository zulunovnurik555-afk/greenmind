import "./app.css"

import greenmind from "../src/assets/greenmind.svg"
import basket from "../src/assets/basket.svg"
import user from "../src/assets/user.svg"
import panels from "../src/assets/panels.svg"
import line from "../src/assets/line.svg"
import search from "../src/assets/search.svg"
import blackfon from "../src/assets/blackfon.svg"
import plant from "../src/assets/plant.svg"
import arrow1 from "../src/assets/arrow1.svg"
import arrow2 from "../src/assets/arrow2.svg"
import sellarrow from "../src/assets/sellarrow.svg"
import cart from "../src/assets/cart.png"
import cart1 from "../src/assets/cart1.png"
import cart2 from "../src/assets/cart2.png"
import about1 from "../src/assets/about1.svg"
import about2 from "../src/assets/about2.svg"
import about3 from "../src/assets/about3.svg"
import nplant from "../src/assets/nplant.png"
import aplant from "../src/assets/aplant.png"
import aplants from "../src/assets/aplants.png"
import swipe from "../src/assets/swipe.svg"
import star from "../src/assets/star.svg"
import cust1 from "../src/assets/cust1.svg"
import cust2 from "../src/assets/cust2.svg"
import facebook from "../src/assets/facebook.svg"
import instagram from "../src/assets/instagram.svg"
import twiter from "../src/assets/twiter.svg"


function App() {

  return (
    <>
      <header className="container head">

        <div className="logo">
          <img src={greenmind} alt="" />
        </div>

        <div className="menu">
          <a style={{ color: "black" }} href="#">Home</a>
          <a href="#">Products</a>
          <a href="#">Contacts</a>
        </div>

        <div className="icons">
          <img src={basket} alt="" />
          <img src={user} alt="" />
          <img src={line} alt="" />
          <img src={panels} alt="" />
        </div>

      </header>

      <main className="container">
        <div className="main">
          <div className="main-l">
            <h1>Buy your dream plants</h1>

            <div className="counts">
              <div>
                <span>50+</span>
                <h5>Plant Species</h5>
              </div>

              <img src={line} alt="" />

              <div>
                <span>100+</span>
                <h5>Customers</h5>
              </div>

            </div>

            <div className="box">
              <input type="text" placeholder="What are you looking for?" />
              <button><img src={search} alt="" /></button>
            </div>

          </div>

          <div className="mainfon">
            <img src={blackfon} alt="" />
          </div>

          <div className="mainplant">
            <img src={plant} alt="" />
          </div>

          <div className="arrow1">
            <img src={arrow1} alt="" />
          </div>

          <div className="arrow2">
            <img src={arrow2} alt="" />
          </div>

        </div>

      </main >

      <section className="container sell">

        <div className="sell-l">
          <h2>Best Selling Plants</h2>
          <p>Easiest way to healthy life by buying your favorite plants </p>
          <button className="sell-btn">
            <span>See more</span>
            <img src={sellarrow} alt="" />
          </button>
        </div>

        <div className="sell-cards">

          <div className="card">
            <img src={cart} alt="" />
            <p style={{ color: "black" }}>Natural Plants</p>
            <p>₱ 1,400.00</p>
          </div>

          <div className="card">
            <img src={cart1} alt="" />
            <p style={{ color: "black" }}>Artificial Plants</p>
            <p>₱ 900.00</p>
          </div>

          <div className="card">
            <img src={cart2} alt="" />
            <p style={{ color: "black" }}>Artificial Plants</p>
            <p>₱ 3,500.00</p>
          </div>

        </div>


      </section>

      <section className="container about">
        <h2>About us</h2>
        <p>Order now and appreciate the beauty of nature</p>

        <div className="about-bottom">

          <div>
            <img src={about1} alt="" />
            <h4>Large Assortment</h4>
            <p>we offer many different types of products with fewer variations in each category.</p>
          </div>

          <div>
            <img src={about2} alt="" />
            <h4>Fast & Free Shipping</h4>
            <p>4-day or less delivery time, free shipping and an expedited delivery option.</p>
          </div>

          <div>
            <img src={about3} alt="" />
            <h4>24/7 Support</h4>
            <p>answers to any business related inquiry 24/7 and in real-time.</p>
          </div>

        </div>

      </section>

      <section className="container">
        <div className="categories">
          <h2>Categories</h2>
          <p>Find what you are looking for</p>

          <div className="cate-fon"></div>

          <div className="cate-card">
            <img src={nplant} alt="" />
            <h4>Natural Plants</h4>
          </div>

          <div className="cate-card2">
            <img src={aplant} alt="" />
            <h4>Natural Plants</h4>
            <div className="cate-btn">
              <p>Horem ipsum dolor sit amet, consectetur adipiscing elit.</p>
              <button>
                <span>Explore</span>
                <img src={sellarrow} alt="" />
              </button>
            </div>
          </div>

          <div className="cate-card3">
            <img src={aplants} alt="" />
            <h4>Natural Plants</h4>
          </div>

        </div>

      </section>

      <section className="container comment">
        <div className="comm-top">
          <h2>What customers say about GREEMIND?</h2>
          <img src={swipe} alt="" />
        </div>

        <div className="felx">
          <div className="comm-btn">
            <p className="comm-text">
              Jorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate
              libero et velit interdum, ac aliquet odio mattis. Class aptent taciti
              sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.
            </p>

            <div className="comm-bottom">

              <img src={cust1} alt="user" />

              <div className="comm-user">
                <h4>John Doe</h4>
                <span>Youtuber</span>
              </div>

              <div className="comm-rate">
                <img src={star} alt="star" />
                <span>4.5</span>
              </div>

            </div>

          </div>

          <div className="comm-btn">
            <p className="comm-text">
              Jorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.
            </p>

            <div className="comm-bottom">

              <img src={cust2} alt="user" />

              <div className="comm-user">
                <h4>John Doe</h4>
                <span>Youtuber</span>
              </div>

              <div className="comm-rate">
                <img src={star} alt="star" />
                <span>4.5</span>
              </div>

            </div>

          </div>
        </div>

      </section >

      <footer className="footer">
        <div className="container">

          <div className="footer-l">
            <img src={greenmind} alt="logo" className="footer-logo" />
            <p>We help you find your dream plant</p>

            <div className="footer-links">
              <a href="#"><img src={facebook} alt="" /></a>
              <a href="#"><img src={instagram} alt="" /></a>
              <a href="#"><img src={twiter} alt="" /></a>
            </div>

            <p className="foot-p">2023 all Right Reserved Term of use GREENMIND</p>

          </div>

          <div className="footer-r">

            <div>
              <h2>Information</h2>
              <span>About</span>
              <span>Product</span>
              <span>Blog</span>
            </div>

            <div>
              <h2>Company</h2>
              <span>Community</span>
              <span>Career</span>
              <span>Our story</span>
            </div>

            <div>
              <h2>Contact</h2>
              <span>Getting Started</span>
              <span>Pricing</span>
              <span>Resources</span>
            </div>

          </div>

        </div>

      </footer>

    </>
  )
}

export default App