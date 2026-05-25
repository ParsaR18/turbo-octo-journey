// src/components/OrderFormHeader.jsx
import React, { useState, useEffect } from "react";
import { Card, Row, Col, Form } from "react-bootstrap";
import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import { loadData } from "../utils";
import initialCustomers from "../data/Customer.json"; // ← مهم

const OrderFormHeader = ({
  customerName,
  setCustomerName,
  orderDate,
  setOrderDate,
  orderCode,
  setOrderCode,
}) => {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    const storedCustomers = loadData("customers", initialCustomers);
    // console.log("📌 Loaded Customers:", storedCustomers);
    setCustomers(storedCustomers);
  }, []);

  return (
    <Card className="shadow mb-4">
      <Card.Header className="bg-secondary text-white">
        <strong>📋 اطلاعات پایه سفارش</strong>
      </Card.Header>
      <Card.Body>
        <Row>
          <Col md={4} className="mb-3">
            <Form.Group>
              <Form.Label>نام مشتری</Form.Label>
              <Form.Select
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                required
              >
                <option value="">-- انتخاب مشتری --</option>
                {customers.map((c) => (
                  <option key={c["کد مشتری"]} value={c["نام مشتری"]}>
                    {c["نام مشتری"]} (کد: {c["کد مشتری"]})
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
          </Col>

          <Col md={4} className="mb-3">
            <Form.Group>
              <Form.Label>تاریخ سفارش</Form.Label>
              <DatePicker
                calendar={persian}
                locale={persian_fa}
                value={orderDate}
                onChange={(dateObject) => {
                  setOrderDate(
                    dateObject ? dateObject.format("YYYY/MM/DD") : "",
                  );
                }}
                format="YYYY/MM/DD"
                render={(value, openCalendar) => (
                  <div className="input-group">
                    <input
                      className="form-control"
                      value={value || ""}
                      onClick={openCalendar}
                      readOnly
                    />
                    <span
                      className="input-group-text"
                      onClick={openCalendar}
                      style={{ cursor: "pointer" }}
                    >
                      📅
                    </span>
                  </div>
                )}
              />
            </Form.Group>
          </Col>

          <Col md={4} className="mb-3">
            <Form.Group>
              <Form.Label>کد سفارش (اختیاری)</Form.Label>
              <Form.Control
                type="number"
                placeholder="خالی بگذارید تا خودکار تولید شود"
                value={orderCode}
                onChange={(e) => setOrderCode(e.target.value)}
              />
            </Form.Group>
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
};

export default OrderFormHeader;
