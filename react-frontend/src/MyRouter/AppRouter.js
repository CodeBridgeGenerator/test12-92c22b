import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { connect } from 'react-redux';
import ProtectedRoute from './ProtectedRoute';

import SingleProductPage from "../components/app_components/ProductPage/SingleProductPage";
import ProductProjectLayoutPage from "../components/app_components/ProductPage/ProductProjectLayoutPage";
import SingleOrderPage from "../components/app_components/OrderPage/SingleOrderPage";
import OrderProjectLayoutPage from "../components/app_components/OrderPage/OrderProjectLayoutPage";
//  ~cb-add-import~

const AppRouter = () => {
    return (
        <Routes>
            {/* ~cb-add-unprotected-route~ */}
<Route path="/product/:singleProductId" exact element={<SingleProductPage />} />
<Route path="/product" exact element={<ProductProjectLayoutPage />} />
<Route path="/order/:singleOrderId" exact element={<SingleOrderPage />} />
<Route path="/order" exact element={<OrderProjectLayoutPage />} />
            <Route element={<ProtectedRoute redirectPath={'/login'} />}>{/* ~cb-add-protected-route~ */}</Route>
        </Routes>
    );
};

const mapState = (state) => {
    const { isLoggedIn } = state.auth;
    return { isLoggedIn };
};
const mapDispatch = (dispatch) => ({
    alert: (data) => dispatch.toast.alert(data)
});

export default connect(mapState, mapDispatch)(AppRouter);
