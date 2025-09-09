import React from 'react'

function Footeer() {
  return (
    <div>
<footer>
  <div class="footer-container">
    
  
    <div className="footer-logo">
      <h2 style={{fontFamily:"cursive" , fontSize:"20px"}}>Cosmetica</h2>
      <p>Luxury cosmetics crafted with love and care. Enhance your natural glow with our premium beauty products.</p>
    </div>

   
    <div className="footer-column">
      <h3>Shop</h3>
      <ul>
        <li><a href="#">Foundation</a></li>
        <li><a href="#">Concealers</a></li>
        <li><a href="#">Mascara</a></li>
        <li><a href="#">Lipstics</a></li>
                <li><a href="#">Eye Palette</a></li>

        <li><a href="#">Highlighters</a></li>

      </ul>
    </div>

   
    <div className="footer-column">
      <h3>Company</h3>
      <ul>
        <li><a href="#">About Us</a></li>
        <li><a href="#">Our Story</a></li>
        <li><a href="#">Careers</a></li>
        <li><a href="#">Contact</a></li>
      </ul>
    </div>

   
    {/* <div className="footer-column newsletter" style={{backgroundColor:"white"}}>
      <h3>Newsletter</h3>
      <p>Subscribe for beauty tips & exclusive offers</p>
      <form>
        <input type="email" placeholder="Enter your email" required/>
        <button type="submit">Join</button>
      </form>
     
    </div> */}


     <div className="social-icons">
        <a href="#"><i class="fab fa-instagram"> <img style={{width:"25px", height:"25px"}}
         src='https://get-picto.com/wp-content/uploads/2023/01/logo-facebook-icon.png' alt='facebookicone'/></i></a>
     
        <a href="#"><i class="fab fa-tiktok"> <img style={{width:"25px", height:"25px"}}
         src='https://cdn-icons-png.flaticon.com/512/2111/2111463.png' alt='facebookicone'/></i></a>
     
        <a href="#"><i class="fab fa-tiktok"> <img style={{width:"30px", height:"30px", borderRadius:"50px"}}
         src='https://icon2.cleanpng.com/20240214/gus/transparent-tiktok-logo-letter-t-silhouette-black-and-white-o-black-and-white-silhouette-of-letter-1710878265159.webp' alt='facebookicone'/></i></a>
       
        
      </div>
  </div>

  
  <div className="footer-bottom">
    &copy; 2025 cosmetica. All rights reserved.
  </div>
</footer>
    </div>
  )
}

export default Footeer