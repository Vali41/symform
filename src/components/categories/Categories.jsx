import React from 'react';

const randomColors = ["#6e6765ff", "#777e78ff", "#848eb8ff", "#a58aa7ff", "#99acabff", "#dddecbff"];


const Categories = (props) => {
	const { productDetails } = props;
	const getRandomColor = () => {
		return randomColors[Math.floor(Math.random() * randomColors.length)];
	};
	return (	
    <div className="container my-5 rounded-3 bg-light p-4 showcase">
      <div className="text-center mb-4 d-flex justify-content-between align-items-center">
        <h2 className="fw-bold">Categories</h2>
        <button className="p-2 rounded cursor-pointer bg-primary text-white border-0">View All Categories</button>
      </div>
      <div className="row">
        
        {productDetails.map(product => (
          <div className="col-md-2 mb-4 rounded" key={product.id}>
            
            <div className="card shadow-sm h-100" style={{ backgroundColor: 'transparent', border: 'none', borderRadius: '10%', boxShadow: `0 4px 8px 0 ${getRandomColor()}`}}>
              
              <img 
                src={product.productImage} 
                className="card-img-top" 
                alt={product.productName} 
                style={{ height: '200px', objectFit: 'cover',borderRadius: '10%' }} 
              />
              <div className="card-body">
                <h6 className="card-title">{product.productName}</h6>
                <p className="card-text">Rs.{product.productPrice}</p>
                <button className="btn btn-primary">Add to Cart</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Categories;