
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaLeaf,
  FaShoppingBag,
  FaStar,
  FaTruck,
  FaHeadset,
  FaShieldAlt,
  FaArrowRight,
  FaHeart,
  FaBars,
  FaTimes,
  FaInstagram,
  FaFacebookF,
  FaPinterestP,
  FaEnvelope,
  FaCheck,
  FaPlus,
  FaMinus,
  FaSeedling
} from "react-icons/fa";
import "./style.css";

const plants = [
  {
    id: 1,
    name: "Monstera Deliciosa",
    category: "Indoor",
    price: 899,
    oldPrice: 1199,
    rating: "4.9",
    image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=700"
  },
{
  id: 2,
  name: "Peace Lily",
  category: "Flowering",
  price: 649,
  oldPrice: 799,
  rating: "4.8",
  image: "https://commons.wikimedia.org/wiki/Special:FilePath/Peace_lily_plant.jpg?width=700"
},
  {
    id: 3,
    name: "Areca Palm",
    category: "Outdoor",
    price: 1099,
    oldPrice: 1399,
    rating: "4.9",
    image: "https://images.unsplash.com/photo-1598880940080-ff9a29891b85?w=700"
  },
  {
    id: 4,
    name: "ZZ Plant",
    category: "Indoor",
    price: 549,
    oldPrice: 699,
    rating: "4.7",
    image: "https://images.unsplash.com/photo-1632207691143-643e2a9a9361?w=700"
  },
  {
    id: 5,
    name: "Rubber Plant",
    category: "Indoor",
    price: 799,
    oldPrice: 999,
    rating: "4.8",
    image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=700"
  },
  {
    id: 6,
    name: "Anthurium",
    category: "Flowering",
    price: 749,
    oldPrice: 949,
    rating: "4.9",
    image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=700"
  },
  {
    id: 7,
    name: "Golden Pothos",
    category: "Hanging",
    price: 399,
    oldPrice: 549,
    rating: "4.8",
    image: "https://images.unsplash.com/photo-1604762524889-3e2fcc145683?w=700"
  },
  {
    id: 8,
    name: "Bird of Paradise",
    category: "Outdoor",
    price: 1299,
    oldPrice: 1599,
    rating: "5.0",
    image: "https://images.unsplash.com/photo-1598880940080-ff9a29891b85?w=700"
  }
];

const blogs = [
  {
    title: "5 Easy Plants for Beginners",
    date: "12 November 2026",
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=700",
    description: "Discover the perfect plants to begin your green journey."
  },
  {
    title: "The Secret to Healthy Plants",
    date: "15 November 2026",
    image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=700",
    description: "Simple watering and sunlight tips for happy plants."
  },
  {
    title: "Bring Nature Into Your Home",
    date: "19 November 2026",
    image: "https://images.unsplash.com/photo-1545241047-6083a3684587?w=700",
    description: "Beautiful ways to decorate your home with greenery."
  },
  {
    title: "A Guide to Everyday Plant Care",
    date: "22 November 2026",
    image: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=700",
    description: "Everything you need to know about growing plants."
  }
];

const testimonials = [
  {
    name: "Priya Sharma",
    location: "Chennai",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300",
    review: "I absolutely love my new plants! They arrived beautifully packed and in perfect condition. My home feels so fresh and peaceful."
  },
  {
    name: "Ananya Mehta",
    location: "Bangalore",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300",
    review: "GreenNest made plant shopping so easy. Amazing quality, beautiful packaging and very helpful customer support."
  }
];

const fadeUp = {
  hidden: { opacity: 0, y: 45 },
  visible: { opacity: 1, y: 0 }
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13
    }
  }
};

function Reveal({ children, className = "" }) {
  return (
    <motion.div
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.75, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const filteredPlants =
    category === "All"
      ? plants
      : plants.filter((plant) => plant.category === category);

  const addToCart = (plant) => {
    setCart((previous) => [...previous, plant]);
  };

  const toggleWishlist = (id) => {
    setWishlist((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const removeFromCart = (index) => {
    setCart((previous) => previous.filter((_, i) => i !== index));
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth"
    });
    setMenuOpen(false);
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  const cartTotal = cart.reduce((total, item) => total + item.price, 0);

  return (
    <main className="greennest">

      {/* NAVBAR */}

      <header className="navbar">
        <a href="#home" className="logo">
          <span className="logo-icon"><FaLeaf /></span>
          GreenNest<span className="logo-dot">.</span>
        </a>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          {[
            ["Home", "home"],
            ["Shop", "products"],
            ["About", "about"],
            ["Reviews", "reviews"],
            ["Blog", "blog"],
            ["Contact", "contact"]
          ].map(([name, id]) => (
            <button key={id} onClick={() => scrollTo(id)}>
              {name}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            className="nav-cart"
            onClick={() => setCartOpen(true)}
            aria-label="Open cart"
          >
            <FaShoppingBag />
            <span>{cart.length}</span>
          </button>

          <button
            className="nav-shop"
            onClick={() => scrollTo("products")}
          >
            Shop Now <FaArrowRight />
          </button>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </header>

      {/* CART DRAWER */}

      <AnimatePresence>
        {cartOpen && (
          <>
            <motion.div
              className="cart-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCartOpen(false)}
            />

            <motion.aside
              className="cart-drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35 }}
            >
              <div className="cart-header">
                <h2>Your Shopping Bag ({cart.length})</h2>
                <button onClick={() => setCartOpen(false)}>
                  <FaTimes />
                </button>
              </div>

              {cart.length === 0 ? (
                <div className="empty-cart">
                  <FaShoppingBag />
                  <h3>Your bag is waiting for greenery!</h3>
                  <button
                    className="green-button"
                    onClick={() => {
                      setCartOpen(false);
                      scrollTo("products");
                    }}
                  >
                    Explore Plants
                  </button>
                </div>
              ) : (
                <>
                  <div className="cart-items">
                    {cart.map((item, index) => (
                      <div className="cart-item" key={`${item.id}-${index}`}>
                        <img src={item.image} alt={item.name} />
                        <div>
                          <h4>{item.name}</h4>
                          <strong>₹{item.price.toLocaleString("en-IN")}</strong>
                          <button onClick={() => removeFromCart(index)}>
                            Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="cart-total">
                    <h3>Total</h3>
                    <strong>₹{cartTotal.toLocaleString("en-IN")}</strong>
                  </div>
                  <p className="cart-note">
                    Shopping demo only — checkout can be connected later.
                  </p>
                </>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* HERO SECTION */}

      <section className="hero" id="home">
        <div className="hero-bg-circle circle-one"></div>
        <div className="hero-bg-circle circle-two"></div>
        <div className="hero-bg-circle circle-three"></div>

        <div className="hero-layout">

          <motion.div
            className="hero-content"
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <span className="hero-tag">
              <FaLeaf /> A LITTLE MORE GREEN
            </span>

            <h1>
              Discover Beautiful
              <span> Plants </span>
              for Every Corner
              of Your Home.
            </h1>

            <p>
              Bring nature closer to you. Explore beautiful plants
              that make every corner feel fresh, calm and alive.
            </p>

            <div className="hero-buttons">
              <button
                className="green-button"
                onClick={() => scrollTo("products")}
              >
                Explore Plants <FaArrowRight />
              </button>

              <button
                className="text-button"
                onClick={() => scrollTo("about")}
              >
                Discover More
              </button>
            </div>

            <div className="hero-rating">
              <div className="rating-avatars">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100" alt="Customer" />
                <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100" alt="Customer" />
                <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100" alt="Customer" />
              </div>

              <div>
                <div className="rating-stars">★★★★★</div>
                <p>Loved by 2,500+ plant lovers</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.1, delay: 0.2 }}
          >
            <div className="hero-image-wrap">
              <img
                src="https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=1000"
                alt="Beautiful green indoor plants"
              />
            </div>

            <div className="floating-card floating-card-top">
              <FaSeedling />
              <div>
                <strong>Fresh & Healthy</strong>
                <span>Grown with love</span>
              </div>
            </div>

            <div className="floating-card floating-card-bottom">
              <FaLeaf />
              <div>
                <strong>Nature at Home</strong>
                <span>Feel the difference</span>
              </div>
            </div>
          </motion.div>

        </div>

        <div className="hero-bottom-note">
          <span>SCROLL TO EXPLORE</span>
          <div className="scroll-line"></div>
        </div>
      </section>

      {/* HERO STATS */}

      <section className="hero-stats">
        <div className="stat-item">
          <FaLeaf />
          <div>
            <strong>250+</strong>
            <span>Plant Varieties</span>
          </div>
        </div>

        <div className="stat-item">
          <FaTruck />
          <div>
            <strong>Free Delivery</strong>
            <span>On orders above ₹999</span>
          </div>
        </div>

        <div className="stat-item">
          <FaHeadset />
          <div>
            <strong>24/7 Support</strong>
            <span>Here to help you</span>
          </div>
        </div>

        <div className="stat-item">
          <FaShieldAlt />
          <div>
            <strong>Safe Packaging</strong>
            <span>Plants delivered with care</span>
          </div>
        </div>
      </section>

      {/* ABOUT / WHY GREENNEST */}

      <section className="why-section" id="about">

        <div className="why-visual">
          <div className="why-image-main">
            <img
              src="https://images.unsplash.com/photo-1575200361170-0ed1eae63317?w=1000"
              alt="Beautiful green indoor plants"
            />
            <span className="scene-label">
              <FaLeaf /> Green Living
            </span>
          </div>

          <div className="why-experience">
            <strong>10+</strong>
            <span>Years of<br />Growing Love</span>
          </div>
        </div>

        <div className="why-content">
          <span className="section-tag">WHY CHOOSE GREENNEST?</span>

          <h2>
            A Greener Home.
            <br />
            A Happier You.
          </h2>

          <p>
            We believe every home deserves a little touch of nature.
            That's why we bring you carefully selected, healthy plants
            that make your spaces feel more beautiful and peaceful.
          </p>

          <div className="why-features">
            <div className="why-feature">
              <span><FaSeedling /></span>
              <div>
                <h3>Healthy Plants</h3>
                <p>Handpicked plants grown with care and attention.</p>
              </div>
            </div>

            <div className="why-feature">
              <span><FaTruck /></span>
              <div>
                <h3>Safe Delivery</h3>
                <p>Thoughtfully packed and delivered to your doorstep.</p>
              </div>
            </div>

            <div className="why-feature">
              <span><FaHeadset /></span>
              <div>
                <h3>Plant Care Support</h3>
                <p>Helpful guidance to keep your plants happy and healthy.</p>
              </div>
            </div>
          </div>

          <button
            className="green-button"
            onClick={() => scrollTo("products")}
          >
            Find Your Plant <FaArrowRight />
          </button>
        </div>

      </section>

      {/* COLLECTION CATEGORIES */}

      <section className="collection-section" id="collections">
        <div className="section-heading">
          <span className="section-tag">FIND YOUR GREEN STYLE</span>
          <h2>Explore Our Plant Collections.</h2>
          <p>
            From cosy corners to open gardens, find the perfect
            plants for every space.
          </p>
        </div>

        <div className="collection-grid">

          <motion.button
            className="collection-card collection-indoor"
            onClick={() => {
              setCategory("Indoor");
              scrollTo("products");
            }}
            whileHover={{ y: -10, scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <img
              src="https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=1000"
              alt="Indoor green houseplants"
            />
            <div className="collection-overlay">
              <span>01 / HOME GREENERY</span>
              <h3>Indoor Plants</h3>
              <p>Bring calm and freshness indoors.</p>
              <span className="collection-link">
                Explore Collection <FaArrowRight />
              </span>
            </div>
          </motion.button>

          <motion.button
            className="collection-card collection-outdoor"
            onClick={() => {
              setCategory("Outdoor");
              scrollTo("products");
            }}
            whileHover={{ y: -10, scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <img
              src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1000"
              alt="Outdoor garden plants"
            />
            <div className="collection-overlay">
              <span>02 / GARDEN LIFE</span>
              <h3>Outdoor Plants</h3>
              <p>Make your outdoor spaces bloom.</p>
              <span className="collection-link">
                Explore Collection <FaArrowRight />
              </span>
            </div>
          </motion.button>

          <motion.button
            className="collection-card collection-flowering"
            onClick={() => {
              setCategory("Flowering");
              scrollTo("products");
            }}
            whileHover={{ y: -10, scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <img
              src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=1000"
              alt="Colourful flowering plants"
            />
            <div className="collection-overlay">
              <span>03 / COLOURFUL BLOOMS</span>
              <h3>Flowering Plants</h3>
              <p>Add natural colour to your world.</p>
              <span className="collection-link">
                Explore Collection <FaArrowRight />
              </span>
            </div>
          </motion.button>

        </div>
      </section>

      {/* PRODUCTS */}

      <section className="products-section" id="products">
        <div className="section-heading">
          <span className="section-tag">OUR GREEN COLLECTION</span>
          <h2>Find Your Perfect Plant.</h2>
          <p>
            Beautiful plants, selected to make your everyday
            spaces feel more alive.
          </p>
        </div>

        <div className="product-filters">
          {["All", "Indoor", "Outdoor", "Flowering", "Hanging"].map((item) => (
            <button
              key={item}
              className={category === item ? "filter-btn active" : "filter-btn"}
              onClick={() => setCategory(item)}
            >
              {item === "All" ? "All Plants" : item}
            </button>
          ))}
        </div>

        <motion.div className="product-grid" layout>
          <AnimatePresence mode="popLayout">
            {filteredPlants.map((plant) => (
              <motion.article
                className="product-card"
                key={plant.id}
                layout
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
              >
                <div className="product-image">
                  <img src={plant.image} alt={plant.name} />

                  <span className="product-badge">BEST SELLER</span>

                  <button
                    className={
                      wishlist.includes(plant.id)
                        ? "wishlist liked"
                        : "wishlist"
                    }
                    onClick={() => toggleWishlist(plant.id)}
                    aria-label="Toggle wishlist"
                  >
                    <FaHeart />
                  </button>
                </div>

                <div className="product-info">
                  <div className="product-rating">
                    <FaStar /> {plant.rating}
                    <span>Plant favourite</span>
                  </div>

                  <h3>{plant.name}</h3>
                  <p className="product-category">{plant.category} Collection</p>

                  <div className="product-bottom">
                    <div className="product-price">
                      <strong>₹{plant.price.toLocaleString("en-IN")}</strong>
                      <del>₹{plant.oldPrice.toLocaleString("en-IN")}</del>
                    </div>

                    <button
                      className="add-cart"
                      onClick={() => addToCart(plant)}
                      aria-label={`Add ${plant.name} to cart`}
                    >
                      <FaPlus />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <button
          className="outline-button"
          onClick={() => setCategory("All")}
        >
          Explore All Plants <FaArrowRight />
        </button>
      </section>

      {/* DISCOUNT SECTION */}

      <section className="offer-section">
        <div className="offer-bg-circle"></div>

        <div className="offer-content">
          <span className="section-tag">A LITTLE GIFT FROM US</span>
          <h2>
            Spring Into Green.
            <br />
            Make More Room for Nature.
          </h2>

          <div className="discount">
            <strong>25%</strong>
            <span>OFF</span>
          </div>

          <p>
            Get 25% off selected plant favourites and bring
            a beautiful touch of nature into your home.
          </p>

          <button
            className="green-button"
            onClick={() => scrollTo("products")}
          >
            Shop the Offer <FaArrowRight />
          </button>

          <small>*Selected plants. Offer subject to availability.</small>
        </div>

        <div className="offer-visual">
          <img
            src="https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=1000"
            alt="Beautiful green plants"
          />
          <div className="offer-sticker">
            <FaLeaf />
            <span>Grow<br />Green</span>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}

      <section className="reviews-section" id="reviews">
        <div className="section-heading">
          <span className="section-tag">REAL PEOPLE. REAL GREEN HOMES.</span>
          <h2>Our Happy Customers<br />Say It Best</h2>
          <p>
            Nothing makes us happier than seeing plants
            become part of your beautiful homes.
          </p>
        </div>

        <div className="review-grid">
          {testimonials.map((review, index) => (
            <motion.div
              className="review-card"
              key={review.name}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.2 }}
            >
              <div className="review-card-inner">
                <div className="review-face review-front">
                  <span className="review-quote-mark">“</span>
                  <div className="review-person">
                    <img src={review.image} alt={review.name} />
                    <div>
                      <h3>{review.name}</h3>
                      <span>{review.location}</span>
                    </div>
                  </div>
                  <div className="review-stars">★★★★★</div>
                  <p>"{review.review}"</p>
                  <span className="review-flip-hint">
                    HOVER TO DISCOVER <FaArrowRight />
                  </span>
                </div>

                <div className="review-face review-back">
                  <FaLeaf className="review-back-leaf" />
                  <span className="section-tag">A GREENNEST MOMENT</span>
                  <h3>Growing happiness,<br />one leaf at a time.</h3>
                  <p>
                    Thank you, {review.name.split(" ")[0]},
                    for making GreenNest part of your home.
                  </p>
                  <div className="verified">
                    <FaCheck /> Verified Customer
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* NEWSLETTER */}

      <section className="newsletter-section">
        <div className="newsletter-circle"></div>

        <div className="newsletter-content">
          <FaLeaf className="newsletter-leaf" />
          <span>STAY CLOSE TO NATURE</span>
          <h2>Get the Green in Your Inbox.</h2>
          <p>
            Fresh plant arrivals, growing tips and exclusive
            offers delivered straight to your inbox.
          </p>

          <form onSubmit={handleSubscribe}>
            <FaEnvelope />
            <input
              type="email"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit">
              Subscribe <FaArrowRight />
            </button>
          </form>

          {subscribed && (
            <div className="subscribe-success">
              <FaCheck /> Thanks for joining our green family!
            </div>
          )}

          <small>No spam. Just a little more green.</small>
        </div>
      </section>

      {/* BLOG */}

      <section className="blog-section" id="blog">
        <div className="section-heading">
          <span className="section-tag">THE GREENNEST JOURNAL</span>
          <h2>Grow Your Green Knowledge.</h2>
          <p>
            Helpful tips, inspiration and stories for
            every plant lover.
          </p>
        </div>

        <div className="blog-grid">
          {blogs.map((blog, index) => (
            <motion.article
              className="blog-card"
              key={blog.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              whileHover={{ y: -8 }}
            >
              <div className="blog-image">
                <img src={blog.image} alt={blog.title} />
                <span>PLANT CARE</span>
              </div>

              <div className="blog-info">
                <small>{blog.date}</small>
                <h3>{blog.title}</h3>
                <p>{blog.description}</p>
                <a href="#contact">
                  Read Article <FaArrowRight />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        <button className="outline-button">
          Explore All Stories <FaArrowRight />
        </button>
      </section>

      {/* FOOTER */}

      <footer className="footer" id="contact">
        <div className="footer-decoration">
          <FaLeaf />
        </div>

        <div className="footer-grid">
          <div className="footer-about">
            <a href="#home" className="footer-logo">
              <FaLeaf /> GreenNest<span>.</span>
            </a>

            <p>
              Bringing nature closer to your home.
              Discover beautiful plants, create peaceful spaces
              and live a greener lifestyle with GreenNest.
            </p>

            <div className="social-links">
              <a href="#contact" aria-label="Instagram"><FaInstagram /></a>
              <a href="#contact" aria-label="Facebook"><FaFacebookF /></a>
              <a href="#contact" aria-label="Pinterest"><FaPinterestP /></a>
            </div>
          </div>

          <div className="footer-column">
            <h3>Explore</h3>
            <a href="#home">Home</a>
            <a href="#products">Shop Plants</a>
            <a href="#about">Our Story</a>
            <a href="#reviews">Reviews</a>
            <a href="#blog">Blog</a>
          </div>

          <div className="footer-column">
            <h3>Customer Care</h3>
            <a href="#contact">Contact Us</a>
            <a href="#contact">Shipping Policy</a>
            <a href="#contact">Return Policy</a>
            <a href="#contact">Plant Care Guide</a>
            <a href="#contact">FAQs</a>
          </div>

          <div className="footer-column footer-contact">
            <h3>Let's Connect</h3>
            <p>greennest@gmail.com</p>
            <p>+91 98580 68968</p>
            <p>Monday - Saturday</p>
            <p>9:00 AM - 6:00 PM</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 GreenNest. All Rights Reserved.</p>
          <p>Designed with <FaHeart /> for Nature.</p>
        </div>
      </footer>

    </main>
  );
}

export default Home;
