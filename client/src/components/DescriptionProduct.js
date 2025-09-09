import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { addcommande } from '../Redux/commandeSlice';
import Swal from 'sweetalert2';

function DescriptionProduct({ ping, setping }) {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user.user);
  const products = useSelector((state) => state.product.productlist);
  const params = useParams();

  const [qte, setqte] = useState(1);

  let oneproduct = products?.find((el) => el._id === params.id);
  console.log(oneproduct);

  // helper to parse string price
  const parsePrice = (priceStr) => {
    if (!priceStr) return 0;
    const match = priceStr.toString().match(/[\d,.]+/); // get numbers
    return match ? parseFloat(match[0].replace(',', '.')) : 0;
  };

  // calculate total
  const totalPrice = parsePrice(oneproduct?.price) * qte;

  return (
    <div style={{ display: 'flex', justifyContent: 'space-around' }}>
      <div>
        <img
          src={oneproduct.img}
          style={{ width: '350px', height: '400px' }}
          alt={oneproduct.name}
        />
      </div>
      <div>
        <h1 style={{ color: 'black' }}>{oneproduct.name}</h1>
        <br />
        <h5 style={{ color: 'black' }}>{oneproduct.description}</h5>
        <br />

        <h3>
          qte:{' '}
          <input
            type="number"
            min="1"
            value={qte}
            onChange={(e) => setqte(Number(e.target.value))}
          />
        </h3>

        {/* Show total price */}
        <h1>{totalPrice.toFixed(2)} DT</h1>

        <br />
        <button
          onClick={() => {
            const commande = {
              img: oneproduct?.img,
              nameuser: user?.name + ' ' + user?.lastname,
              productname: oneproduct?.name,
              id_product: oneproduct?._id,
              qte: qte, // ✅ now uses the updated value
              total_price: parsePrice(oneproduct?.price) * qte, // ✅ recalc
              date: new Date(),
              status: 'non confirmé',
            };

            dispatch(addcommande(commande));
            setping(!ping);
            Swal.fire({
              title: 'Good job!',
              text: 'Product added to cart!',
              icon: 'success',
            });
          }}
          className="bbtn"
          style={{
            border: '2px solid black',
            padding: '8px  30px',
            backgroundColor: ' transparent',
            fontSize: '17px',
            color: 'black',
          }}
        >
          Add to Basket
        </button>

        <div>
          <br />
          <br />
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <img
              style={{ width: '40px', height: '40px' }}
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-TaTZ-Y-nhQKwDtCZy22uh3zq9j8RdA3e7Q&s"
              alt="deliveryicone"
            />
            <div>
              <h1 style={{ fontSize: '15px' }}>Home or pickup delivery</h1>
              <h4 style={{ fontSize: '13px' }}>
                Standard delivery is 4 working days
              </h4>
              <p style={{ fontSize: '11px' }}>
                Express and Same day delivery available
              </p>
            </div>
          </div>
          <br />

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <img
              style={{ width: '40px', height: '40px' }}
              src="https://i.pinimg.com/564x/b3/f1/da/b3f1da70927cc796e51f5a9066dde860.jpg"
              alt="deliveryicone"
            />

            <div>
              <h1 style={{ fontSize: '15px' }}>
                Click & Collect: Free in-store pickup
              </h1>
              <h4 style={{ fontSize: '13px' }}>
                Choose a store to check in-store availability
              </h4>
            </div>
          </div>
          <br />

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <img
              style={{ width: '40px', height: '40px' }}
              src="https://cdn-icons-png.flaticon.com/512/4989/4989753.png"
              alt="deliveryicone"
            />

            <div>
              <h1 style={{ fontSize: '15px' }}>Returns</h1>
              <h4 style={{ fontSize: '13px' }}>
                Free returns for up to 14 days
              </h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DescriptionProduct;
