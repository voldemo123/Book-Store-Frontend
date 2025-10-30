import React from 'react'
import { FiShoppingCart } from 'react-icons/fi'
import { getImgUrl } from '../../utils/getImgUrl'
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addToCart } from '../../redux/features/cart/cartSlice'

const BookCard = ({ book }) => {
  const dispatch = useDispatch()

  const handleAddToCart = (product) => {
    dispatch(addToCart(product))
  }

  return (
    <div className="rounded-lg transition-shadow duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center sm:h-50 sm:justify-center gap-4">
        <div className="sm:h-50 sm:flex-shrink-0 border rounded-md">
            
          <Link to={`/books/${book._id}`}>
            <img
              src={`${getImgUrl(book.coverImage)}`}
              alt={book?.title}
              className="w-small bg-cover p-0 rounded-md cursor-pointer hover:scale-105 transition-all duration-200"
            />
          </Link>
        </div>

        <div>
         <Link to={`/books/${book._id}`}>
        <h3 className="text-base font-semibold text-center hover:text-blue-600 mb-2">
          {book?.title}
        </h3>
      </Link>

           <p className="text-sm text-gray-600 text-center mb-3 line-clamp-3">
        {book?.description?.length > 80
          ? `${book.description.slice(0, 80)}...`
          : book?.description}
      </p>
          <p className=" flex justify-center font-medium mb-5">
            ₹{book?.newPrice}
            <span className="flex justify-center font-normal ml-2">
              
            </span>
          </p>
          <div className="flex justify-center">
        <button
          onClick={() => handleAddToCart(book)}
          className="btn-primary text-sm px-4 py-1 flex items-center gap-1"
        >
          <FiShoppingCart />
          <span>Add to Cart</span>
        </button>
      </div>
        </div>
      </div>
    </div>
  )
}

export default BookCard
