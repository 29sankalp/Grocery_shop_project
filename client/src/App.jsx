import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import { useContext } from "react";

import Home from "./Pages/Home";
import Products from "./Pages/Products";
import ProductDetails from "./Pages/ProductDetails";
import Cart from "./Pages/Cart";
import MyOrders from "./Pages/MyOrders";
import ProductCategory from "./pages/ProductCategory";
import AddAddress from "./pages/AddAddress";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Auth from "./models/Auth";

import SellerLogin from "./components/seller/SellerLogin";
import SellerLayout from "./pages/seller/SellerLayout";
import AddProduct from "./pages/seller/AddProduct";
import ProductList from "./pages/seller/ProductList";
import Orders from "./pages/seller/Orders";

import { AppContext } from "./context/AppContext";
import { Toaster } from "react-hot-toast";

const App = () => {
  const { isSeller, showUserLogin } = useContext(AppContext);
  const location = useLocation();

  const isSellerPath = location.pathname.startsWith("/seller");

  return (
    <div className="text-default min-h-screen">
      {!isSellerPath && <Navbar />}
      {showUserLogin && <Auth />}
      <Toaster />

      <div className="px-6 md:px-16 lg:px-24 xl:px-32">
        <Routes>
          {/* USER ROUTES */}
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:category" element={<ProductCategory />} />
          <Route path="/product/:category/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/my-orders" element={<MyOrders />} />
          <Route path="/add-address" element={<AddAddress />} />

          {/* SELLER LOGIN */}
          <Route path="/seller/login" element={<SellerLogin />} />

          {/* SELLER DASHBOARD (PROTECTED) */}
          <Route
            path="/seller"
            element={
              isSeller === true ? (
                <SellerLayout />
              ) : (
                <Navigate to="/seller/login" replace />
              )
            }
          >
            <Route index element={<AddProduct />} />
            <Route path="product-list" element={<ProductList />} />
            <Route path="orders" element={<Orders />} />
          </Route>
        </Routes>
      </div>

      {!isSellerPath && <Footer />}
    </div>
  );
};

export default App;




// import {Routes, Route, useLocation} from "react-router-dom";
// import Home from "./Pages/Home"
// import Products from "./Pages/Products"
// import ProductDetails from "./Pages/ProductDetails"
// import Cart from "./Pages/Cart"
// import Navbar from "./components/Navbar";
// import {useContext} from "react";
// import {AppContext} from "./context/AppContext"
// import MyOrders from "./Pages/MyOrders";
// import Auth from "./models/Auth";
// import ProductCategory from "./pages/ProductCategory";
// import Footer from "./components/Footer";
// import { Toaster } from "react-hot-toast";
// import AddAddress from "./pages/AddAddress";
// import SellerLogin from "./components/seller/SellerLogin";
// import SellerLayout from "./pages/seller/SellerLayout";
// import  AddProduct from "./pages/seller/AddProduct"
// import  ProductList from "./pages/seller/ProductList"
// import  Orders from "./pages/seller/Orders"



// const App = () => {
//   const {isSeller,showUserLogin}=useContext(AppContext)
//   const isSellerPath= useLocation().pathname.includes("seller")
//   return (
//     <div className="text-default min-h-screen">
//       {isSellerPath ? null : <Navbar />}
//       {showUserLogin ? <Auth/> : null}
//       <Toaster/> 

//       <div className="px-6 md:px-16 lg:px-24 xl:px-32">
//         <Routes>
//           <Route path='/' element={<Home />}/>
//           <Route path='/products' element={<Products />}/>
//           <Route path='/product/:category/:id' element={<ProductDetails />}/>
//           <Route path='/products/:category' element={<ProductCategory />}/>
//           <Route path='/cart' element={<Cart/>}/>
//           <Route path='/my-orders' element={<MyOrders/>}/>
//           <Route path='/add-address' element={<AddAddress/>}/>

//           <Route  path="/seller" element={isSeller?<SellerLayout/>:<SellerLogin/>}>
//           <Route index  element={isSeller?<AddProduct/>:null}/>
//           <Route path="product-list" element={isSeller?<ProductList/>:null}/>
//           <Route path="orders" element={isSeller?<Orders/>:null}/>
//           </Route>
          
//         </Routes> 
//       </div>

//       {isSellerPath?null:<Footer/>}

//     </div>
//   ) 
// }

// export default App
