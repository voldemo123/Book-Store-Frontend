import { Link } from "react-router-dom";
import {
  HiMiniBars3CenterLeft,
  HiOutlineShoppingCart,
} from "react-icons/hi2";
import { IoSearchOutline } from "react-icons/io5";
import avatarImg from "../assets/avatar.png";
import { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useAuth } from "../context/AuthContext";
import { useFetchAllBooksQuery } from "../redux/features/books/booksApi";
import { addToCart } from "../redux/features/cart/cartSlice";

const navigation = [
  { name: "Dashboard", href: "/user-dashboard" },
  { name: "Orders", href: "/orders" },
  { name: "Cart Page", href: "/cart" },
  { name: "Check Out", href: "/checkout" },
];

const Navbar = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const searchRef = useRef(null);

  const cartItems = useSelector((state) => state.cart.cartItems);
  const { currentUser, logout } = useAuth();
  const { data: books = [] } = useFetchAllBooksQuery();
  const dispatch = useDispatch();

  const handleLogOut = () => logout();
  const handleAddToCart = (book) => {
    dispatch(addToCart(book));
    setSelectedBook(null);
  };

  const adminEmail = "fjamil814@gmail.com";
  const isAdmin = currentUser && currentUser.email === adminEmail;

  // 🔍 Filter books dynamically
  useEffect(() => {
    if (searchTerm.trim() === "") {
      setFilteredBooks([]);
    } else {
      const filtered = books.filter((book) =>
        book.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredBooks(filtered);
    }
  }, [searchTerm, books]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setFilteredBooks([]);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="max-w-screen-2xl mx-auto px-4 py-6 relative">
      <nav className="flex justify-between items-center">
        {/* Left side */}
        <div className="flex items-center md:gap-16 gap-4">
          <Link to="/">
            <HiMiniBars3CenterLeft className="size-6 text-gray-700 hover:text-black transition-colors duration-300" />
          </Link>

          {/* 🔍 Search bar */}
          <div className="relative sm:w-72 w-40 space-x-2" ref={searchRef}>
            <IoSearchOutline className="absolute left-3 inset-y-2 text-gray-500" />
            <input
              type="text"
              placeholder="Search books..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-gray-100 w-full py-1 md:px-8 px-6 rounded-md focus:outline-none focus:ring-2 focus:ring-black transition-all duration-300"
            />

            {/* 📚 Search dropdown */}
            {filteredBooks.length > 0 && (
              <div className="absolute top-10 left-0 bg-white border border-gray-200 rounded-md shadow-xl w-full z-40 max-h-60 overflow-y-auto animate-fadeIn">
                {filteredBooks.map((book) => (
                  <div
                    key={book._id}
                    className="px-4 py-2 cursor-pointer hover:bg-gray-100 transition-all duration-200"
                    onClick={() => {
                      setSelectedBook(book);
                      setFilteredBooks([]);
                      setSearchTerm("");
                      setIsExpanded(false);
                    }}
                  >
                    <h4 className="text-sm font-semibold text-gray-800">
                      {book.title}
                    </h4>
                    <p className="text-xs text-gray-500">
                      {book.category} • {book.description.slice(0, 30)}...
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right side */}
        <div className="relative flex items-center md:space-x-3 space-x-2">
          {/* User Avatar */}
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
                  <span className="relative z-10 text-sm font-semibold">
                    Login
                  </span>
                </Link>
              </div>
            )}
          </div>

          {/* 🛒 Cart */}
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

      {/* 🖤 Responsive Popup */}
      {selectedBook && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 animate-fadeIn backdrop-blur-sm sm:p-0 p-4">
          <div
            className="relative bg-gradient-to-b from-gray-900 to-black text-white sm:w-96 w-full sm:rounded-2xl rounded-t-2xl sm:animate-scaleUp animate-slideUp
            shadow-2xl border border-gray-700 overflow-hidden max-h-[90vh] sm:max-h-none"
          >
            <button
              className="absolute top-3 right-4 text-gray-400 hover:text-white text-2xl transition"
              onClick={() => setSelectedBook(null)}
            >
              &times;
            </button>

            <div className="p-8 overflow-y-auto max-h-[80vh] sm:max-h-full">
              <h2 className="text-3xl font-bold mb-3 tracking-wide text-white">
                {selectedBook.title}
              </h2>
              <p className="text-sm text-gray-400 italic mb-4">
                Category: {selectedBook.category}
              </p>
              <div className="border-t border-gray-700 my-3"></div>

              <p
                className={`text-gray-200 leading-relaxed transition-all duration-500 ${
                  isExpanded ? "max-h-60" : "max-h-24 overflow-hidden"
                }`}
              >
                {selectedBook.description}
              </p>
              {selectedBook.description.length > 150 && (
                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="text-sm mt-2 text-gray-400 hover:text-white transition"
                >
                  {isExpanded ? "Show Less ▲" : "Read More ▼"}
                </button>
              )}

              <div className="mt-6 flex justify-center">
                <button
                  onClick={() => handleAddToCart(selectedBook)}
                  className="bg-white text-black px-5 py-2 rounded-md font-semibold hover:bg-gray-200 active:scale-95 transition-all"
                >
                  Add to Cart
                </button>
              </div>
            </div>

            <div className="absolute inset-0 rounded-2xl border border-white/10 shadow-[0_0_20px_rgba(255,255,255,0.15)] pointer-events-none"></div>
          </div>
        </div>
      )}

      {/* ✨ Animations */}
      <style jsx="true">{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes scaleUp {
          from {
            transform: scale(0.8);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
        @keyframes slideUp {
          from {
            transform: translateY(100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease forwards;
        }
        .animate-scaleUp {
          animation: scaleUp 0.3s ease forwards;
        }
        .animate-slideUp {
          animation: slideUp 0.35s ease forwards;
        }
      `}</style>
    </header>
  );
};

export default Navbar;
