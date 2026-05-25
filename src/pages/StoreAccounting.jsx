// src/pages/StoreAccounting.jsx
import React, { useState } from "react";
import { Container, Row, Col, Button, Alert } from "react-bootstrap";
import { useOrder } from "../hooks/useOrder";
import { useMessage } from "../hooks/useMessage";
import { getTodayDate } from "../utils";
import OrderFormHeader from "../components/OrderFormHeader";
import OrderItemForm from "../components/OrderItemForm";
import OrderItemsTable from "../components/OrderItemsTable";

const StoreAccounting = () => {
  const {
    orderItems,
    addItem,
    removeItem,
    submitOrder,
    resetForm,
    orderTotal,
  } = useOrder();
  const [message, setMessage, clearMessage] = useMessage();

  const [customerName, setCustomerName] = useState("");
  const [orderDate, setOrderDate] = useState(getTodayDate());
  const [orderCode, setOrderCode] = useState("");

  const handleSubmit = () => {
    const result = submitOrder(customerName, orderDate, orderCode);

    if (result) {
      setMessage({
        type: "success",
        text: `سفارش با کد ${result.orderCode} ثبت شد. مجموع: ${result.total.toLocaleString()} تومان`,
      });
      setCustomerName("");
      setOrderDate(getTodayDate());
      setOrderCode("");
      resetForm();
    } else {
      setMessage({ type: "danger", text: "لطفاً اطلاعات لازم را تکمیل کنید." });
    }
  };

  return (
    <Container fluid>
      <h2 className="mb-4 text-center">🧾 ثبت سفارش جدید</h2>

      {message && (
        <Alert variant={message.type} onClose={clearMessage} dismissible>
          {message.text}
        </Alert>
      )}

      <OrderFormHeader
        customerName={customerName}
        setCustomerName={setCustomerName}
        orderDate={orderDate}
        setOrderDate={setOrderDate}
        orderCode={orderCode}
        setOrderCode={setOrderCode}
      />

      <Row className="mt-3">
        <Col lg={5}>
          <OrderItemForm onAddItem={addItem} />
        </Col>
        <Col lg={7}>
          <OrderItemsTable
            orderItems={orderItems}
            onRemoveItem={removeItem}
            orderTotal={orderTotal}
          />

          <div className="d-grid mt-3">
            <Button
              variant="primary"
              size="lg"
              onClick={handleSubmit}
              disabled={orderItems.length === 0}
            >
              ثبت سفارش نهایی
            </Button>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default StoreAccounting;
