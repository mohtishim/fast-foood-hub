import React from "react";
import "./App.css";
import { Route, Routes } from "react-router-dom";
import Signup from "./Screens/Signup";
import Login from "./Screens/Login";
import { ToastContainer } from "react-toastify";
import Home from "./Screens/Home";
import AuthProtector from "./Screens/AuthProtector";
import HomeProtector from "./Screens/HomeProtector";
import Cart from "./Screens/Cart";
import AdminProtecter from "./Admin/AdminProtecter";
import Admin from "./Admin/Admin";
import AdminParent from "./Admin/AdminParent";
import BranchManagement from "./Admin/BranchManagement";
import RegisterBranch from "./Admin/RegisterBranch";
import Buy from "./Screens/Buy";
import ManageBranches from "./Admin/ManageBranches";
import ProductManagement from "./Admin/ProductManagement";
import AddProduct from "./Admin/AddProduct";
import AllProducts from "./Admin/AllProducts";
import EditProduct from "./Admin/EditProduct";
import InventoryManagement from "./Admin/InventoryManagement";
import OffersDiscounts from "./Admin/OfferAndDiscount";
import EmployeeList from "./Admin/EmployeeList";
import BranchDetails from "./Screens/BranchDetails";
import BuyOrder from "./Screens/BuyOrder";
import Orders from "./Screens/Orders";
import BranchProtecter from "./Branch/BranchProtecter";
import Branch from "./Branch/Branch";
import BranchParent from "./Branch/BranchParent";
import ProductList from "./Branch/ProductList";
import EmployeeManagement from "./Branch/EmployeeManagement";
import Reviews from "./Branch/Reviews";
import BranchInventoryManagement from "./Branch/InventoryManagement";
import AddEmployee from "./Branch/AddEmployee";
import BranchEmployeeList from "./Branch/EmployeeList";

const App = () => {
  return (
    <>
      <Routes>
        <Route element={<AuthProtector />}>
          <Route path="/" element={<Signup />} />
          <Route path="/login" element={<Login />} />
        </Route>
        <Route element={<HomeProtector />}>
          <Route path="/home" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/buy" element={<Buy />} />
          <Route path="/branch/:id" element={<BranchDetails />} />
          <Route path="/buy/:branchId/:productId" element={<BuyOrder />} />
          <Route path="/orders" element={<Orders />} />
        </Route>

        {/* For Admin  */}
        <Route element={<BranchProtecter />}>
          <Route path="/branch" element={<BranchParent />}>
            <Route index element={<Branch />} />
            <Route path="products" element={<ProductList />} />
            <Route path="inventory" element={<BranchInventoryManagement />} />
            <Route path="employees" element={<EmployeeManagement />} />
            <Route path="add-employees" element={<AddEmployee />} />
            <Route path="employees-list" element={<BranchEmployeeList />} />

            
            
            <Route path="reviews" element={<Reviews />} />


          </Route>
        </Route>

        {/* For Admin  */}
        <Route element={<AdminProtecter />}>
          <Route path="/admin" element={<AdminParent />}>
            <Route index element={<Admin />} />
            <Route path="branch-management" element={<BranchManagement />} />
            <Route path="register-branch" element={<RegisterBranch />} />
            <Route path="manage-branches" element={<ManageBranches />} />
            <Route path="product-management" element={<ProductManagement />} />
            <Route path="add-product" element={<AddProduct />} />
            <Route path="all-products" element={<AllProducts />} />
            <Route
              path="edit-product/:branchId/:productId"
              element={<EditProduct />}
            />
            <Route
              path="inventory-management"
              element={<InventoryManagement />}
            />
            <Route path="offers-discounts" element={<OffersDiscounts />} />
            <Route path="employee-list" element={<EmployeeList />} />
          </Route>
        </Route>
      </Routes>

      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </>
  );
};

export default App;
