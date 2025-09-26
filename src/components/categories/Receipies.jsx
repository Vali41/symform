import React  from "react";

const Recipies = (props) => {
  const { recipeDetails } = props;
  return (	
	<div className="container my-5 rounded-3 bg-light p-4 showcase">
		<div className="text-center mb-4">
			<h2 className="fw-bold">Simple and tasty recipes</h2>
			<p className="text-secondary">Our best receipies for you</p>
		</div>
		<div className="row">
			{recipeDetails.map(recipe => (
				<div className="col-md-4 mb-4" key={recipe.id}>
					<div className="card shadow-sm h-100">
						<img
							src={recipe.recipeImage}
							className="card-img-top"
							alt={recipe.recipeName}
							style={{ height: '200px', objectFit: 'cover' }}
						/>
						<div className="card-body">
							<h6 className="card-title">{recipe.recipeName}</h6>
							<p className="card-text">Time: {recipe.recipeTime}</p>
						</div>
					</div>
				</div>
			))}
		</div>
	</div>
  )
}
export default Recipies;