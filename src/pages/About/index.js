const About = () => {
	return (
		<div className='min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white py-16 px-6'>
			<div className='max-w-5xl mx-auto'>
				{/* Header */}
				<div className='text-center mb-16'>
					<h1 className='text-5xl font-extrabold mb-4'>About Our Store</h1>

					<p className='text-gray-300 text-lg max-w-2xl mx-auto'>
						We are passionate about providing high-quality products at competitive prices while
						delivering an excellent shopping experience for our customers.
					</p>
				</div>

				{/* Story Section */}
				<div className='bg-white text-gray-800 rounded-3xl shadow-2xl p-8 mb-10'>
					<h2 className='text-3xl font-bold mb-4'>Our Story</h2>

					<p className='text-lg leading-relaxed'>
						Founded with a simple mission, our store aims to connect customers with top-quality
						products from trusted brands. We believe online shopping should be easy, enjoyable, and
						accessible to everyone.
					</p>
				</div>

				{/* Mission & Vision */}
				<div className='grid md:grid-cols-2 gap-8 mb-10'>
					<div className='bg-white text-gray-800 rounded-3xl shadow-xl p-8 hover:scale-105 transition duration-300'>
						<h2 className='text-2xl font-bold mb-4'>Our Mission</h2>

						<p>
							To offer high-quality products, excellent customer service, and a smooth online
							shopping experience for customers around the world.
						</p>
					</div>

					<div className='bg-white text-gray-800 rounded-3xl shadow-xl p-8 hover:scale-105 transition duration-300'>
						<h2 className='text-2xl font-bold mb-4'>Our Vision</h2>

						<p>
							To become one of the most trusted and customer-focused online stores by continuously
							improving our services and product selection.
						</p>
					</div>
				</div>

				{/* Stats */}
				<div className='grid grid-cols-2 md:grid-cols-4 gap-6'>
					<div className='bg-blue-600 rounded-2xl p-6 text-center'>
						<h3 className='text-3xl font-bold'>10K+</h3>
						<p>Customers</p>
					</div>

					<div className='bg-purple-600 rounded-2xl p-6 text-center'>
						<h3 className='text-3xl font-bold'>500+</h3>
						<p>Products</p>
					</div>

					<div className='bg-green-600 rounded-2xl p-6 text-center'>
						<h3 className='text-3xl font-bold'>99%</h3>
						<p>Satisfaction</p>
					</div>

					<div className='bg-orange-600 rounded-2xl p-6 text-center'>
						<h3 className='text-3xl font-bold'>24/7</h3>
						<p>Support</p>
					</div>
				</div>
			</div>
		</div>
	);
};

export default About;
