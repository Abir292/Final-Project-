import React, { useState } from 'react'
import Carrousel from './Carrousel'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';

function Home() {
  const [categorie, setcategorie] = useState("all");
  return (
    <div>
    <Carrousel />
    <br/>
    <div className='PHOP'>
      <div className='cat'>
         <button className='buttn' ouonClick={()=>setcategorie("Foundation")}>
       <Link to="/foundation"> 
     <img src='https://s.alicdn.com/@sc04/kf/Hdbda1ed81fd34ab4b6b8f76be9c712d43/Natural-Organic-BB-Cream-Makeup-Face-Original-Fit-Me-Glowing-Matte-Waterproof-Private-Logo-Best-Brand-Foundation-Makeup.jpg_300x300.jpg' 
     alt='foundationimg'
     style={{borderRadius:"50%" , width:"170px",height:"170px"  }}/>
     
      </Link>
       </button> 

       <h4 style={{fontSize:"20px" , padding:"5px"}}>Foundation</h4>
      </div>
      <div className='cat'>
        <Link to="/concealer">
       <img src='https://i5.walmartimages.com/seo/Decor-Store-OTWOO-Moisturizing-Whitening-Liquid-Foundation-Long-Lasting-Smooth-Concealer_707e2013-ccdc-484d-bd30-08633760ef56.8927fa60746c0eb0a16fc513b8658e9b.jpeg'
       alt='concealerimg'
       style={{borderRadius:"50%", width:"170px",height:"170px"}}/>
       </Link>
       <h4 style={{fontSize:"20px" , padding:"5px"}}>Concealer</h4>
      </div>
      <div className='cat'>
        <Link to="/Mascara">
       <img src='https://s.alicdn.com/@sc04/kf/H319de02ac8aa4e84987715054a2d71dbl/All-Natural-Vegan-Liquid-Organic-Clear-Brow-Gel-Mascara-Private-Label-Makeup-Thick-Eyebrow-Setting-Styling-Enhancers-Gel-Glue.png_300x300.jpg'
       alt='mascaraimg'
       style={{borderRadius:"50%", width:"170px",height:"170px"}}/>
      </Link>
      
       <h4 style={{fontSize:"20px" , padding:"5px"}}>Mascara</h4>
      </div>
      <div className='cat'>

        {/* Eye palette */}

        <Link to="/EyePalette">
       <img src='https://ae01.alicdn.com/kf/S99c2790773d247679e35cc3fa12eb355c.jpg'
       alt='eyepaletteimg'
       style={{borderRadius:"50%", width:"170px",height:"170px"}}/>
       </Link>
       <h4 style={{fontSize:"20px" , padding:"5px"}}>Eye Palette</h4>
      </div>
      <div className='cat'>
         <Link to="/Lipsticks">
       <img src='https://m.media-amazon.com/images/I/61qXFES7H+L._UF1000,1000_QL80_.jpg'
       alt='lipsticimg'
       style={{borderRadius:"50%", width:"170px",height:"170px"}}/>
      </Link>
       <h4 style={{fontSize:"20px" , padding:"5px"}}>Lipstic</h4>
      </div>
      <div className='cat'>
         <Link to="/Highlighters">
       <img src='https://s.alicdn.com/@sc04/kf/Hfd6347f868b749f1a55e3d2b289be17dm/OEM-Glow-Face-Make-up-High-light-Pressed-Powder-highlighter-Wholesale-Custom-Logo-Mini-Single-Cheek-Highlighter-Makeup.jpg'
       alt='highlighterimg'
       style={{borderRadius:"50%", width:"170px",height:"170px"}}/>
      </Link>
       <h4 style={{fontSize:"20px" , padding:"5px"}}>Highlighters</h4>
      </div>
    </div>



<br/>

{/* summer sale */}

<div><h4 style={{fontSize:"40px" , textAlign:"center"}}> Summer Sale</h4></div>
<div className='homesale'>

  <div className='cardss'>
   <Card style={{ width: '18rem' }}>
    <span className="sale-badge">-20%</span>
      <Card.Img  style={{height:"240px"}}
      variant="top" src="https://m.media-amazon.com/images/I/51o4ArFDQAL._AC_.jpg" />
      <Card.Body>
        <Card.Title>Huda Beauty</Card.Title>
        <Card.Text >
          Nude Obsessions Eyeshadow Palette.
        </Card.Text>
        <Card.Text >
          45 DT
        </Card.Text>
        <Button variant="primary" style={{ fontSize:"15px", backgroundColor:"transparent",color:"black", border:"2px solid black", borderRadius:"none", width:"150px"}}>Add to Basket</Button>
      </Card.Body>
    </Card>


    <Card style={{ width: '18rem' }}>
      <span className="sale-badge">-30%</span>
      <Card.Img style={{height:"240px"}}
      variant="top" src="https://s.alicdn.com/@sc04/kf/Heceb7d40e58548aa930b6ba3a51ebf51d/O.TWO.O-High-Grade-Matte-Lip-Stick-Non-Stick-Waterproof-Long-Lasting-Mineral-Based-Velvet-Lip-Makeup-4g-Net-Weight.jpg_300x300.jpg" />
      <Card.Body>
        <Card.Title>O.TWO.O</Card.Title>
        <Card.Text >
          Explicit - Lipstick.
        </Card.Text>
        <Card.Text >
          50 DT
        </Card.Text>
        <Button variant="primary"  style={{ fontSize:"15px", backgroundColor:"transparent",color:"black", border:"2px solid black", borderRadius:"none", width:"150px"}}>Add to Basket</Button>
      </Card.Body>
    </Card>
   
    <Card style={{ width: '18rem' }}>
      <span className="sale-badge">-30%</span>
      <Card.Img style={{height:"240px"}}
      variant="top" src="https://s.alicdn.com/@sc04/kf/H6b44536e8a7b45e991da96382c30f06eY/Custom-Make-up-Brand-Makeup-Products-Full-Coverage-Liquid-Concealer-Makeup-Contour-Palette-Makeup-Face-Concealer.jpg" />
      <Card.Body>
        <Card.Title>Your Logo</Card.Title>
        <Card.Text>
          Radiant Creamy Concealer.
        </Card.Text>
        <Card.Text >
          35 DT
        </Card.Text>
        <Button variant="primary" style={{ fontSize:"15px", backgroundColor:"transparent",color:"black", border:"2px solid black", borderRadius:"none", width:"150px"}}>Add to Basket</Button>
      </Card.Body>
    </Card>


    <Card style={{ width: '18rem' }}>
      <span className="sale-badge">-30%</span>
      <Card.Img style={{height:"240px"}}
      variant="top" src="https://cloudshopbd.com/wp-content/uploads/2025/01/Beauty-Glazed-2in1-Bushy-Big-Eyeliner-Mascara-04-cloushopbd-1.jpg" />
      <Card.Body>
        <Card.Title>Bushy Big</Card.Title>
        <Card.Text >
          Better Than Love Mascara - Volumizing Mascara..
        </Card.Text>
        <Card.Text >
          60 DT
        </Card.Text>
        <Button variant="primary" style={{ fontSize:"15px", backgroundColor:"transparent",color:"black", border:"2px solid black", borderRadius:"none", width:"150px"}}>Add to Basket</Button>
      </Card.Body>
    </Card>

     <Card style={{ width: '18rem' }}>
      <span className="sale-badge">-30%</span>
      <Card.Img style={{height:"240px"}}
      variant="top" src="https://s.alicdn.com/@sc04/kf/HTB1uq4RasrrK1RjSspaq6AREXXa9.jpg?avif=close&webp=close" />
      <Card.Body>
        <Card.Title>O.TWO.O</Card.Title>
        <Card.Text >
          Super Coverage Concealer.
        </Card.Text>
        <Card.Text >
          40 DT
        </Card.Text>
        <Button variant="primary" style={{ fontSize:"15px", backgroundColor:"transparent",color:"black", border:"2px solid black", borderRadius:"none", width:"150px"}}>Add to Basket</Button>
      </Card.Body>
    </Card>
     <Card style={{ width: '18rem' }}>
      <span className="sale-badge">-25%</span>
      <Card.Img style={{height:"240px"}}
      variant="top" src="https://s.alicdn.com/@sc04/kf/Hc3f71d98650941c5bc0eb228ea27d294w.jpg?avif=close&webp=close" />
      <Card.Body>
        <Card.Title>ALUSVIR FIT</Card.Title>
        <Card.Text >
          24 Hours foundation.
        </Card.Text>
        <Card.Text >
          85 DT
        </Card.Text>
        <Button variant="primary" style={{ fontSize:"15px", backgroundColor:"transparent",color:"black", border:"2px solid black", borderRadius:"none", width:"150px"}}>Add to Basket</Button>
      </Card.Body>
    </Card>
     <Card style={{ width: '18rem' }}>
      <span className="sale-badge">-30%</span>
      <Card.Img style={{height:"240px"}}
      variant="top" src="https://s.alicdn.com/@sc04/kf/Hf57a1bc2630a4ee6ba2022bf31961cc7p.png?avif=close&webp=close" />
      <Card.Body>
        <Card.Title>HUDA BEAUTY</Card.Title>
        <Card.Text >
Nude Obsessions Eyeshadow Palette

        </Card.Text>
        <Card.Text >
          77 DT
        </Card.Text>
        <Button variant="primary" style={{ fontSize:"15px", backgroundColor:"transparent",color:"black", border:"2px solid black", borderRadius:"none", width:"150px"}}>Add to Basket</Button>
      </Card.Body>
    </Card>
     <Card style={{ width: '18rem' }}>
      <span className="sale-badge">-30%</span>
      <Card.Img style={{height:"240px"}}
      variant="top" src="https://s.alicdn.com/@sc04/kf/H37391668200c4b1f8a03d3a0fdcf23178.jpg?avif=close&webp=close" />
      <Card.Body>
        <Card.Title>O.TWO.O</Card.Title>
        <Card.Text >
          Liquid matte lipstick.
        </Card.Text>
        <Card.Text >
          55 DT
        </Card.Text>
        <Button variant="primary" style={{ fontSize:"15px", backgroundColor:"transparent",color:"black", border:"2px solid black", borderRadius:"none", width:"150px"}}>Add to Basket</Button>
      </Card.Body>
    </Card>
    </div>
</div>

{/* cosmetica brands */}

<marquee   className="brands" direction="left" >

  <div style={{display:"flex"}}>
<div style={{gap:"2rem", padding:"20px"}}>

  <img style={{width:"100px" , height:"70px"
  }}
  alt='brandsicone'
  src='https://cdn.worldvectorlogo.com/logos/huda-1.svg'/>

  <img style={{width:"100px" , height:"70px"
  }}
  alt='brandsicone'
  src='https://logos-world.net/wp-content/uploads/2020/09/Clarins-Emblem.png'/>
  <img style={{width:"100px" , height:"70px"
  }}
  alt='brandsicone'
  src='https://www.sephora-events.com/img/brands/gucci.png'/>
  <img style={{width:"100px" , height:"70px"
  }}
  alt='brandsicone'
  src='https://1000logos.net/wp-content/uploads/2018/08/Sephora-Emblem.png'/>
  <img style={{width:"100px" , height:"70px"
  }}
  alt='brandsicone'
  src='https://fashionchinaagency.com/wp-content/uploads/2020/02/photo.jpg'/>
  <img style={{width:"100px" , height:"70px"
  }}
  alt='brandsicone'
  src='https://anytimemakeup.com.au/cdn/shop/collections/BourJois-Logo.jpg?v=1687872911'/>
   <img style={{width:"100px" , height:"70px"
  }}
  alt='brandsicone'
  src='https://upload.wikimedia.org/wikipedia/commons/d/dd/NARS_Cosmetics_logo.png'/>
   <img style={{width:"100px" , height:"70px"
  }}
  alt='brandsicone'
  src='https://cdn.shopify.com/s/files/1/0747/1018/8308/files/latest-logo_f35e26c0-3ec7-488e-9734-4f49900071ea.png?height=628&pad_color=fff&v=1682419725&width=1200'/>

 <img style={{width:"100px" , height:"70px"
  }}
  alt='brandsicone'
  src='https://brandlogos.net/wp-content/uploads/2014/10/lancome-logo-brandlogos.net_-512x512.png'/>
   <img style={{width:"100px" , height:"70px"
  }}
  alt='brandsicone'
  src='https://www.telford-plaza.com/v3/assets/blte5e6ece6e81816eb/bltea08b05c7fa015d2/6180f13fa61df875c34598ed/make_UP_FOR_EVER_LOGO_540.jpg'/>
   <img style={{width:"100px" , height:"70px"
  }}
  alt='brandsicone'
  src='https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Valentino_logo.svg/800px-Valentino_logo.svg.png'/>



</div>


<div style={{gap:"2rem", padding:"20px"}}>

  <img style={{width:"100px" , height:"70px"
  }}
  alt='brandsicone'
  src='https://cdn.worldvectorlogo.com/logos/huda-1.svg'/>

  <img style={{width:"100px" , height:"70px"
  }}
  alt='brandsicone'
  src='https://logos-world.net/wp-content/uploads/2020/09/Clarins-Emblem.png'/>
  <img style={{width:"100px" , height:"70px"
  }}
  alt='brandsicone'
  src='https://www.sephora-events.com/img/brands/gucci.png'/>
  <img style={{width:"100px" , height:"70px"
  }}
  alt='brandsicone'
  src='https://1000logos.net/wp-content/uploads/2018/08/Sephora-Emblem.png'/>
  <img style={{width:"100px" , height:"70px"
  }}
  alt='brandsicone'
  src='https://fashionchinaagency.com/wp-content/uploads/2020/02/photo.jpg'/>
  <img style={{width:"100px" , height:"70px"
  }}
  alt='brandsicone'
  src='https://anytimemakeup.com.au/cdn/shop/collections/BourJois-Logo.jpg?v=1687872911'/>
   <img style={{width:"100px" , height:"70px"
  }}
  alt='brandsicone'
  src='https://upload.wikimedia.org/wikipedia/commons/d/dd/NARS_Cosmetics_logo.png'/>
   <img style={{width:"100px" , height:"70px"
  }}
  alt='brandsicone'
  src='https://cdn.shopify.com/s/files/1/0747/1018/8308/files/latest-logo_f35e26c0-3ec7-488e-9734-4f49900071ea.png?height=628&pad_color=fff&v=1682419725&width=1200'/>

 <img style={{width:"100px" , height:"70px"
  }}
  alt='brandsicone'
  src='https://brandlogos.net/wp-content/uploads/2014/10/lancome-logo-brandlogos.net_-512x512.png'/>
   <img style={{width:"100px" , height:"70px"
  }}
  alt='brandsicone'
  src='https://www.telford-plaza.com/v3/assets/blte5e6ece6e81816eb/bltea08b05c7fa015d2/6180f13fa61df875c34598ed/make_UP_FOR_EVER_LOGO_540.jpg'/>
   <img style={{width:"100px" , height:"70px"
  }}
  alt='brandsicone'
  src='https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Valentino_logo.svg/800px-Valentino_logo.svg.png'/>



</div>
</div>
</marquee>


{/* looks makeup */}

<div style={{display:"flex" , justifyContent:"space-around", alignItems:"center"}}>
  <div  className='palettehoo' >
    
  <h1 style={{paddingTop:"250px"  , fontSize:"40px"}}>SHIELED AND <br/> SHINE</h1>
  
  </div>
  <div className='girlmak'>
     <h1  style={{paddingTop:"250px"  , fontSize:"40px"}}>SOMEONE <br/>SPECIAL</h1>
  </div>
</div>

{/* cosmetica's news */}

<div style={{display:"flex", justifyContent:"space-around" , padding:"40px"}}>
 <div>
  <h1>Receive Cosmetica's news and offers!</h1>
  <p>Subscribe to our newsletter to enjoy all the benefits.</p>
  </div>
  <div >
    <h6 style={{fontSize:"15px", color:"black"}}>Email*</h6>
    <input placeholder='Ex:example@gmail.com'   style={{width:"250px", padding:"8px"}}/>

    <button style={{border:"none" , width:"80px" , padding:"10px" ,marginLeft:"10px" ,backgroundColor:"#97675c", color:"white"}}>Subscribe</button>
    </div> 
</div>

    </div>


  )
}

export default Home