
const Review = () => {

    const Reviews = [
        {
            id: 1,
            name: "Femi Ola",
            rating: 4,
            comment: "Amazing service and fast delivery! Got my new phone in perfect condition. Will definitely shop here again!",
        },
        {
            id: 2,
            name: "Babatunde Akins",
            rating: 5,
            comment: "Excellent quality and fast Highly recommend! My laptop arrived ahead of time and customer care was super helpful.",
        },
        {
            id: 3,
            name: "Hammad Awowole",
            rating: 4,
            comment: "Quality products, fair prices, and lightning-fast delivery. My go-to electronics store!",
        },
        {
            id: 4,
            name: "Yusuff Balogun",
            rating: 4,
            comment: "Smooth experience from browsing to delivery. Great deals and genuine gadgets",
        },
        {
            id: 5,
            name: "Jane Doe",
            rating: 5,
            comment: "Impressed with the range and support. Bought a smart TV and the setup help was a bonus!",
        },
        {
            id: 6,
            name: "Alice Johnson",
            rating: 4,
            comment: "Authentic products and great after-sales service. A reliable store for all electronics!.",
        },
    ];
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-xl flex justify-center">What people say</h2>
        <p className="text-gray-600 flex justify-center mb-6">Reviews from our lovely customers</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Reviews.map((review) => (
                <div key={review.id} className="bg-white p-6 rounded-lg shadow-md">
                    <div className="flex items-center mb-4">
                        <div className="h-12 w-12 rounded-full bg-purple-600 text-white flex items-center justify-center mr-4">
                            {review.name.charAt(0)}
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold">{review.name}</h3>
                            <div className="flex text-yellow-400">
                                {Array.from({ length: review.rating }).map((_, index) => (
                                    <span key={index}>★</span>
                                ))}
                                {Array.from({ length: 5 - review.rating }).map((_, index) => (
                                    <span key={index} className="text-gray-300">★</span>
                                ))}
                            </div>
                        </div>
                    </div>
                    <p className="text-gray-700">{review.comment}</p>
                </div>
            ))}
        </div>
    </div>
  )
}

export default Review