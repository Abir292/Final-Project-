
import "./Contact.css";
import React, { useRef } from 'react';
import emailjs from '@emailjs/browser';
function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm('service_p7uhtpj', 'template_nvkn37d', form.current, {
        publicKey: 'jf971kvHp8uPWgwtV',
      })
      .then(
        () => {
          console.log('SUCCESS!');
        },
        (error) => {
          console.log('FAILED...', error.text);
        },
      );
  };
  return (
    <div>
       <div className="contact-page">
      

      {/* <section className="branches">
        <h2>Meet Us At</h2>
        <ul>
          
            <li >
              <p>address</p>
              <p>phone</p>
              <p>email</p>
            </li>
         
        </ul>
        <p className="description">
          Cras dictum odio sed aliquam eleifend. Lorem ipsum dolor sit amet, consecte adipiscing elit. Etiam lorem lectus porta.
        </p>
      </section> */}


      {/* sending email with email ejs */}

      <section className="get-in-touch">
        <h2>Let’s Start a Conversation !</h2>
        <form  ref={form} onSubmit={sendEmail} className="contact-form">
          <div className="name-fields">
            <input type="text" name="user_name" placeholder="First Name" required  />
            <input type="text" name="user_lastName" placeholder="Last Name" required />
          </div>
          <input type="email" name="user_email" placeholder="Email" required />
          <input type="tel" name="user_phone" placeholder="Mobile Number" required />
          <textarea name="message" placeholder="Message" rows="4" required />
          <button type="submit" onClick={()=>alert("well done")}>Submit</button>
        </form>
      </section>

      {/* <aside className="sidebar-contact">
        <h3>Contact</h3>
        <p>+(1) 000 123 456 789</p>
        <p>info@example.com</p>
        <p>No: 58 A, East Madison Street, Baltimore, MD, USA 4508</p>
        <p>
          Rorem ipsum sit amet, sed do eiusmod ut labore et dolore magna aliqua. Risus
          commodo viverra maecenas accumsan lacus vel facilisis.
        </p>
      </aside> */}

    

     
    </div>

<div style={{display:"flex" , marginLeft:"100px"}}>
 <div className="infoContainer" style={{height:"400px", width:"450px"}}>
        <div className="infoBlock" >
          <h3>Address</h3>
          <p>AZUR CITY Shopping Mall<br />Tunisia</p>
        </div>
        <div className="infoBlock">
          <h3>Email</h3>
          <p>hello@cosmetica.com</p>
        </div>
        <div className="infoBlock" >
          <h3>Phone</h3>
          <p> 58 100 200</p>
        </div>
        <div  className="infoBlock">
          <h3>Hours</h3>
          <p>Mon–Fri: 9 AM–6 PM<br/>Sat: 10 AM–4 PM</p>
        </div>
      </div>
      <div >
 <iframe
    title="Azur City Mall Location"
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3197.855450833362!2d10.253304874948833!3d36.726032671878386!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12fd362adc182301%3A0xd3937b63f4c56d1b!2sCentre%20Commercial%20AZUR%20CITY!5e0!3m2!1sfr!2stn!4v1757363512566!5m2!1sfr!2stn"
    width="750"
    height="400"
    style={{ border: 0 }}
    allowFullScreen=""
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  ></iframe>

      </div>
      </div>
    </div>
  )
}

export default Contact