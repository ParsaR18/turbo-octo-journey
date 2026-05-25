// src/pages/CommercialCosts.jsx
import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Table,
  Form,
  Button,
  Alert,
} from "react-bootstrap";
import { useCommercialCosts } from "../hooks/useCommercialCosts";
import { useMessage } from "../hooks/useMessage";

const CommercialCosts = () => {
  const { orders, hazineList, addedCosts, addCost } = useCommercialCosts();
  const [message, setMessage, clearMessage] = useMessage();

  const [selectedOrderCode, setSelectedOrderCode] = useState("");
  const [productName, setProductName] = useState("");
  const [selectedCostCode, setSelectedCostCode] = useState("");
  const [costAmount, setCostAmount] = useState("");

  const selectedCost = hazineList.find(
    (c) => c["کد هزینه"] === selectedCostCode,
  );

  const handleAddCost = () => {
    if (!selectedOrderCode || !selectedCostCode) {
      setMessage({
        type: "danger",
        text: "لطفاً کد سفارش و کد هزینه را انتخاب کنید.",
      });
      return;
    }
    const amount = parseInt(costAmount, 10);
    if (isNaN(amount) || amount <= 0) {
      setMessage({ type: "danger", text: "مبلغ باید عدد مثبت باشد." });
      return;
    }

    addCost(selectedOrderCode, productName, selectedCostCode, amount);
    setMessage({
      type: "success",
      text: `هزینه "${selectedCost["نام هزینه"]}" به لیست اضافه شد.`,
    });

    // ریست فیلدها
    setSelectedCostCode("");
    setCostAmount("");
    setProductName("");
  };

  const handleFinalSave = () => {
    if (addedCosts.length === 0) {
      setMessage({ type: "warning", text: "هیچ هزینه‌ای اضافه نشده است." });
      return;
    }
    setMessage({
      type: "success",
      text: `${addedCosts.length} هزینه با موفقیت ثبت نهایی شد.`,
    });
  };

  return (
    <Container fluid>
      <h2 className="mb-4 text-center">💰 ثبت هزینه‌های سفارش (بازرگانی)</h2>

      {message && (
        <Alert variant={message.type} onClose={clearMessage} dismissible>
          {message.text}
        </Alert>
      )}

      {/* فرم افزودن هزینه */}
      <Card className="shadow mb-4">
        <Card.Body>
          <Row className="mb-3">
            <Col md={6}>
              <Form.Group>
                <Form.Label>کد سفارش</Form.Label>
                <Form.Select
                  value={selectedOrderCode}
                  onChange={(e) => setSelectedOrderCode(e.target.value)}
                >
                  <option value="">-- انتخاب کنید --</option>
                  {orders.map((order) => (
                    <option key={order["کد سفارش"]} value={order["کد سفارش"]}>
                      {order["کد سفارش"]}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Label>نام محصول / طرح</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="نام محصول را وارد کنید"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                />
              </Form.Group>
            </Col>
          </Row>

          <Row className="mb-3">
            <Col md={6}>
              <Form.Group>
                <Form.Label>کد هزینه</Form.Label>
                <Form.Select
                  value={selectedCostCode}
                  onChange={(e) => setSelectedCostCode(e.target.value)}
                >
                  <option value="">-- انتخاب کنید --</option>
                  {hazineList.map((h) => (
                    <option key={h["کد هزینه"]} value={h["کد هزینه"]}>
                      {h["کد هزینه"]}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Label>نام هزینه</Form.Label>
                <Form.Control
                  type="text"
                  value={selectedCost ? selectedCost["نام هزینه"] : ""}
                  readOnly
                />
              </Form.Group>
            </Col>
          </Row>

          <Row className="align-items-end">
            <Col md={8}>
              <Form.Group>
                <Form.Label>مبلغ (تومان)</Form.Label>
                <Form.Control
                  type="number"
                  min="0"
                  value={costAmount}
                  onChange={(e) => setCostAmount(e.target.value)}
                  placeholder="مبلغ را وارد کنید"
                />
              </Form.Group>
            </Col>
            <Col md={4}>
              <Button
                variant="success"
                className="w-100"
                onClick={handleAddCost}
              >
                افزودن به لیست
              </Button>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* جدول هزینه‌ها */}
      <Card className="shadow mb-4">
        <Card.Header className="bg-info text-white">
          <strong>📋 هزینه‌های ثبت‌شده ({addedCosts.length} مورد)</strong>
        </Card.Header>
        <Card.Body className="p-0">
          <Table responsive striped hover className="mb-0">
            <thead className="table-dark">
              <tr>
                <th>کد سفارش</th>
                <th>نام محصول</th>
                <th>کد هزینه</th>
                <th>نام هزینه</th>
                <th>مبلغ (تومان)</th>
              </tr>
            </thead>
            <tbody>
              {addedCosts.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center text-muted py-4">
                    هنوز هیچ هزینه‌ای اضافه نشده است
                  </td>
                </tr>
              ) : (
                addedCosts.map((item) => (
                  <tr key={item.id}>
                    <td>{item.orderCode}</td>
                    <td>{item.productName}</td>
                    <td>{item.costCode}</td>
                    <td>{item.costName}</td>
                    <td>{item.amount.toLocaleString()}</td>
                  </tr>
                ))
              )}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      {/* دکمه ثبت نهایی - زیر جدول */}
      <div className="d-grid">
        <Button
          variant="primary"
          size="lg"
          onClick={handleFinalSave}
          disabled={addedCosts.length === 0}
        >
          ثبت نهایی همه هزینه‌ها
        </Button>
      </div>
    </Container>
  );
};

export default CommercialCosts;
