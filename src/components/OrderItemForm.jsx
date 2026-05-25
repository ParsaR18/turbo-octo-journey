// src/components/OrderItemForm.jsx
import React, { useState } from "react";
import { Card, Form, Button, Alert } from "react-bootstrap";
import { loadData } from "../utils";
import initialGoods from "../data/Goods.json"; // ← این خط خیلی مهم است

const OrderItemForm = ({ onAddItem }) => {
  const [goods] = useState(() => loadData("goods", initialGoods));
  const [selectedProductCode, setSelectedProductCode] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [unitPrice, setUnitPrice] = useState(0);
  const [message, setMessage] = useState(null);

  const handleProductChange = (e) => {
    const code = e.target.value;
    setSelectedProductCode(code);

    const product = goods.find((p) => p["کد کالا"] === parseInt(code, 10));
    setUnitPrice(product ? product["فی"] : 0);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedProductCode) {
      setMessage({ type: "danger", text: "لطفاً یک طرح انتخاب کنید." });
      return;
    }
    if (quantity <= 0) {
      setMessage({ type: "danger", text: "مقدار باید بزرگتر از صفر باشد." });
      return;
    }

    onAddItem({
      productCode: parseInt(selectedProductCode),
      quantity: parseInt(quantity),
      unitPrice: parseInt(unitPrice || 0),
    });

    setSelectedProductCode("");
    setQuantity(1);
    setUnitPrice(0);
    setMessage({ type: "success", text: "قلم به سفارش اضافه شد." });
  };

  return (
    <Card className="shadow mb-4">
      <Card.Header className="bg-primary text-white">
        <strong>➕ افزودن قلم به سفارش</strong>
      </Card.Header>
      <Card.Body>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>نام طرح (کالا)</Form.Label>
            <Form.Select
              value={selectedProductCode}
              onChange={handleProductChange}
              required
            >
              <option value="">-- انتخاب کنید --</option>
              {goods.map((g) => (
                <option key={g["کد کالا"]} value={g["کد کالا"]}>
                  {g["نام طرح"]} (کد: {g["کد کالا"]})
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>مقدار</Form.Label>
            <Form.Control
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>فی (قیمت واحد - تومان)</Form.Label>
            <Form.Control
              type="number"
              value={unitPrice}
              onChange={(e) => setUnitPrice(e.target.value)}
              placeholder="تومان"
            />
          </Form.Group>

          <Button variant="success" type="submit" className="w-100">
            افزودن به سفارش
          </Button>
        </Form>

        {message && (
          <Alert
            variant={message.type}
            className="mt-3"
            dismissible
            onClose={() => setMessage(null)}
          >
            {message.text}
          </Alert>
        )}
      </Card.Body>
    </Card>
  );
};

export default OrderItemForm;
