import React from 'react';
import Card from 'react-bootstrap/Card';
import Name from './components/Name';
import Price from './components/Price';
import Description from './components/Description';
import Image from './components/Image';
//import { product } from './product';

function App() {
const firstName = "Ali"; // Change this or leave empty
const products = [
    { 
      id:1,

  name: " RED Sneakers",
  price: "$150",
  description: "Comfortable and stylish sneakers perfect for everyday wear .",
  image: "https://cdn.idealo.com/folder/Product/5075/6/5075656/s1_produktbild_gross_2/nike-air-force-1.jpg" // Make sure to add this image in public/assets/
},
{
  id:2,

  name: "cool Sneakers",
  price: "$130",
  description: "Comfortable and stylish sneakers perfect for everyday wear .",
  image: "https://sizeer.ro/api/images/offer-1012300708/seo/gallery/thumbnails/images/20/2003780/m126299eaadb31b13650a863ca635dc3c_453096_z_1.jpg" // Make sure to add this image in public/assets/
},
{
  id:3,

  name: "Cool Sneakers",
  price: "$170",
  description: " .",
  image: "https://sizeer.de/api/images/offer-715247268/seo/gallery/thumbnails/images/11/1193161/m7a234d7e6bafdfacf0df9beaf0c8a6ed_425866_z_1.jpg" // Make sure to add this image in public/assets/
},


];
console.log(products);
  return (
    <div style={{ marginTop: '20px', textAlign: 'center' }}>
      <h3>{firstName ? `Hello, ${firstName}!` : "Hello, there!"}</h3>

      {firstName && (
      
        <img 
          src="https://ca-times.brightspotcdn.com/dims4/default/8fe0b21/2147483647/strip/true/crop/6122x4081+0+1/resize/1440x960!/quality/75/?url=https%3A%2F%2Fcalifornia-times-brightspot.s3.amazonaws.com%2F0b%2F7b%2F5b56302840069c22cf1fa46957be%2F1351750-fi-sneaker-buyer-coolkicks-jlc-16172-009.jpg" 
          alt="profile" 
          style={{ width: '100px', borderRadius: '50%', marginTop: '30px' }} 
        />
      )}

      <div style={{ 
        display: 'flex', 
        flexWrap: 'wrap', 
        justifyContent: 'center', 
        gap: '30px', 
        marginTop: '50px' 
      }}>
        {products.map((element) => (
          <Card 
            key={element.id} 
            style={{ 
              width: '22rem', 
              padding: '15px', 
              boxShadow: '0 8px 15px rgba(0,0,0,0.3)', 
              borderRadius: '15px' 
            }}
          >
            {/* Pass element props to each component */}
            <Image image={element.image} />
            <Name name={element.name} />
            <Price price={element.price} />
            <Description description={element.description} />
          </Card>
        ))}
      </div>
    </div>
  );
}

export default App;
