import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { Navbar, Nav, Container } from "react-bootstrap";
import Home from "./pages/Home";
import StoreAccounting from "./pages/StoreAccounting";
import ProductDefinition from "./pages/ProductDefinition";
import CustomerDefinition from "./pages/CustomerDefinition";
import PendingOrders from "./pages/PendingOrders";
import OrderFormulaRegistration from "./pages/OrderFormulaRegistration";
// import ProtectedRoute from "./components/ProtectedRoute";
import PriceUpdatePage from "./pages/PriceUpdatePage";
import OrderViewPage from "./pages/OrderViewPage";
import CommercialCosts from "./pages/CommercialCosts";
import CommercialCostRegistration from "./pages/CommercialCostRegistration";
import FormulaDefinition from "./pages/FormulaDefinition";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import "./App.css";

function AppContent() {
  // const { user } = useAuth();

  return (
    <Router>
      <div className="app d-flex flex-column min-vh-100">
        <Navbar bg="dark" variant="dark" expand="md" sticky="top">
          <Container>
            <Navbar.Brand as={Link} to="/">
              🏭 سامانه تولید
            </Navbar.Brand>
            <Navbar.Toggle aria-controls="main-navbar" />
            <Navbar.Collapse id="main-navbar">
              <Nav className="me-auto">
                <Nav.Link as={Link} to="/">
                  خانه
                </Nav.Link>
                {/* همه لینک‌ها بدون شرط نقش نمایش داده می‌شوند */}
                <Nav.Link as={Link} to="/accounting">
                  ثبت سفارش
                </Nav.Link>
                <Nav.Link as={Link} to="/define-product">
                  تعریف کالا
                </Nav.Link>
                <Nav.Link as={Link} to="/define-customer">
                  تعریف مشتری
                </Nav.Link>
                <Nav.Link as={Link} to="/pending-orders">
                  تعیین فرمول
                </Nav.Link>
                <Nav.Link as={Link} to="/update-prices">
                  بروزرسانی قیمت
                </Nav.Link>
                <Nav.Link as={Link} to="/view-orders">
                  مشاهده سفارشات
                </Nav.Link>
                <Nav.Link as={Link} to="/commercial-costs">
                  هزینه‌های سفارش
                </Nav.Link>
                <Nav.Link as={Link} to="/define-formula">
                  تعریف فرمول
                </Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        <main className="flex-grow-1 py-4">
          <Container>
            <Routes>
              <Route path="/" element={<Home />} />
              {/* مسیرهای بدون محافظت (ProtectedRoute موقتاً عبور مستقیم) */}
              <Route path="/accounting" element={<StoreAccounting />} />
              <Route path="/define-product" element={<ProductDefinition />} />
              <Route path="/define-customer" element={<CustomerDefinition />} />
              <Route path="/pending-orders" element={<PendingOrders />} />
              <Route
                path="/order-formula/:dtlOrderId"
                element={<OrderFormulaRegistration />}
              />
              <Route
                path="/commercial-cost/:dtlOrderId"
                element={<CommercialCostRegistration />}
              />
              <Route path="/update-prices" element={<PriceUpdatePage />} />
              <Route path="/view-orders" element={<OrderViewPage />} />
              <Route path="/commercial-costs" element={<CommercialCosts />} />
              <Route path="/define-formula" element={<FormulaDefinition />} />
            </Routes>
          </Container>
        </main>
      </div>
    </Router>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
