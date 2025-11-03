import { Link, useNavigate } from "react-router-dom";
import {
  HiMiniBars3CenterLeft,
  HiOutlineShoppingCart,
} from "react-icons/hi2";
import { IoSearchOutline } from "react-icons/io5";
import avatarImg from "../assets/avatar.png";
import { useState } from "react";
import { useSelector } from "react-redux";
import { useAuth } from "../context/AuthContext";
import { useFetchAllBooksQuery } from "../redux/features/books/booksApi";

const navigation = [
  { name: "Dashboard", href: "/user-dashboard" },
  { name: "Orders", href: "/orders" },
  { name: "Cart Page", href: "/cart" },
  { name: "Check Out", href: "/checkout" },
];

const Navbar = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [showResults, setShowResults] = useState(false);
  const cartItems = useSelector((state) => state.cart.cartItems);
  const { currentUser, logout } = useAuth();
  const { data: books = [] } = useFetchAllBooksQuery();
  const navigate = useNavigate();

  const handleLogOut = () => logout();
  const adminEmail = "fjamil814@gmail.com";
  const isAdmin = currentUser && currentUser.email === adminEmail;

  // Filter books by search term
  const filteredBooks = books.filter((book) =>
    book.title?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleResultClick = (id) => {
    setShowResults(false);
    setSearchTerm("");
    navigate(`/books/${id}`);
  };

  return (
    <header className="max-w-screen-2xl mx-auto px-4 py-6 relative">
      <nav className="flex justify-between items-center">
        {/* Left side */}
        <div className="flex items-center md:gap-16 gap-4">
          <Link to="/">
            <HiMiniBars3CenterLeft className="size-6 text-gray-700 hover:text-black transition-colors duration-300" />
          </Link>

          {/* Search input */}
          <div className="relative sm:w-72 w-40 space-x-2">
            <IoSearchOutline className="absolute inline-block left-3 inset-y-2 text-gray-500" />
            <input
              type="text"
              placeholder="Search here"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setShowResults(e.target.value.length > 0);
              }}
              className="bg-gray-100 w-full py-1 md:px-8 px-6 rounded-md focus:outline-none focus:ring-2 focus:ring-black transition-all duration-300"
            />

            {/* Search results popup */}
            {showResults && filteredBooks.length > 0 && (
              <div className="absolute top-10 left-0 w-full bg-black text-white rounded-md shadow-lg z-50 max-h-60 overflow-y-auto border border-gray-700">
                {filteredBooks.map((book) => (
                  <div
                    key={book._id}
                    onClick={() => handleResultClick(book._id)}
                    className="p-3 cursor-pointer hover:bg-gray-800 transition-all duration-200"
                  >
                    <h4 className="font-semibold">{book.title}</h4>
                    <p className="text-sm text-gray-400">
                      {book.category || "Uncategorized"}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right side */}
        <div className="relative flex items-center md:space-x-3 space-x-2">
          {/* User avatar & dropdown */}
          <div>
            {currentUser ? (
              <>
                <button onClick={() => setIsDropdownOpen(!isDropdownOpen)}>
                  <img
                    src={avatarImg}
                    alt="User Avatar"
                    className="size-7 rounded-full ring-2 ring-gray-800 hover:ring-black transition-all duration-300"
                  />
                </button>

                {isDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-md z-40 border border-gray-200">
                    <ul className="py-2">
                      {navigation.map((item) => (
                        <li
                          key={item.name}
                          onClick={() => setIsDropdownOpen(false)}
                        >
                          <Link
                            to={item.href}
                            className="block px-4 py-2 text-sm hover:bg-gray-100"
                          >
                            {item.name}
                          </Link>
                        </li>
                      ))}

                      {isAdmin && (
                        <li>
                          <Link
                            to="/admin"
                            className="block px-4 py-2 text-sm text-black font-medium hover:bg-gray-100"
                            onClick={() => setIsDropdownOpen(false)}
                          >
                            Admin Panel
                          </Link>
                        </li>
                      )}

                      <li>
                        <button
                          onClick={handleLogOut}
                          className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 text-gray-700"
                        >
                          Logout
                        </button>
                      </li>
                    </ul>
                  </div>
                )}
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="relative group flex items-center justify-center bg-white text-black border border-black sm:px-6 px-2 py-1 rounded-sm overflow-hidden transition-all duration-500 hover:text-white"
                  style={{ height: "34px" }}
                >
                  <span className="absolute inset-0 bg-black scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-in-out"></span>
                  <span className="relative z-10 text-sm font-semibold">Login</span>
                </Link>
              </div>
            )}
          </div>

          {/* Cart button */}
          <Link
            to="/cart"
            className="bg-black text-white p-1 sm:px-6 px-2 flex items-center rounded-sm hover:bg-gray-800 transition-colors duration-300"
            style={{ height: "34px" }}
          >
            <HiOutlineShoppingCart />
            <span className="text-sm font-semibold sm:ml-1">
              {cartItems.length > 0 ? cartItems.length : 0}
            </span>
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
