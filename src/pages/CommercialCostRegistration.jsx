// src/pages/CommercialCostRegistration.jsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Container, Card, Form, Button, Alert, Table } from "react-bootstrap";
import { loadData } from "../utils";
import { useCommercialCost } from "../hooks/useCommercialCost";
import { useMessage } from "../hooks/useMessage";
import initialHazine from "../data/hazine.json";

const CommercialCostRegistration = () => {
  const { dtlOrderId } = useParams();
  const navigate = useNavigate();

  const { hazineList, addedCosts, addCost } = useCommercialCost();
  const [message, setMessage, clearMessage] = useMessage();

  const [selectedCostCode, setSelectedCostCode] = useState("");
  const [costAmount, setCostAmount] = useState("");

  // هزینه‌های مربوط به این جزئیات خاص
  const currentItemCosts = addedCosts.filter(
    (c) => c.dtlOrderId === parseInt(dtlOrderId),
  );

  const handleAddCost = () => {
    if (!selectedCostCode || !costAmount) {
      setMessage({ type: "danger", text: "لطفاً هزینه و مبلغ را وارد کنید." });
      return;
    }

    const success = addCost(dtlOrderId, "", "", selectedCostCode, costAmount);
    if (success) {
      setMessage({ type: "success", text: "هزینه با موفقیت اضافه شد." });
      setSelectedCostCode("");
      setCostAmount("");
    }
  };

  const handleFinalSave = () => {
    if (currentItemCosts.length === 0) {
      setMessage({ type: "warning", text: "هیچ هزینه‌ای اضافه نشده است." });
      return;
    }
    setMessage({
      type: "success",
      text: `${currentItemCosts.length} هزینه برای این محصول ثبت نهایی شد.`,
    });
  };

  return (
    <Container>
      <h2 className="mb-4 text-center">
        💰 ثبت هزینه برای جزئیات #{dtlOrderId}
      </h2>

      {message && (
        <Alert variant={message.type} onClose={clearMessage} dismissible>
          {message.text}
        </Alert>
      )}

      {/* کارت ثبت هزینه */}
      <Card className="shadow mb-4">
        <Card.Header className="bg-primary text-white">
          <strong>اضافه کردن هزینه جدید</strong>
        </Card.Header>
        <Card.Body>
          <Form
            onSubmit={(e) => {
              e.preventDefault();
              handleAddCost();
            }}
          >
            <Form.Group className="mb-3">
              <Form.Label>نوع هزینه</Form.Label>
              <Form.Select
                value={selectedCostCode}
                onChange={(e) => setSelectedCostCode(e.target.value)}
                required
              >
                <option value="">-- انتخاب نوع هزینه --</option>
                {hazineList.map((h) => (
                  <option key={h["کد هزینه"]} value={h["کد هزینه"]}>
                    {h["کد هزینه"]} - {h["نام هزینه"]}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label>مبلغ (تومان)</Form.Label>
              <Form.Control
                type="number"
                min="0"
                value={costAmount}
                onChange={(e) => setCostAmount(e.target.value)}
                required
              />
            </Form.Group>

            <Button variant="success" type="submit" className="w-100">
              اضافه کردن هزینه
            </Button>
          </Form>
        </Card.Body>
      </Card>

      {/* جدول هزینه‌های اضافه شده برای این محصول */}
      <Card className="shadow mb-4">
        <Card.Header className="bg-info text-white">
          <strong>
            هزینه‌های ثبت شده برای این محصول ({currentItemCosts.length} مورد)
          </strong>
        </Card.Header>
        <Card.Body className="p-0">
          <Table responsive striped hover>
            <thead className="table-dark">
              <tr>
                <th>کد هزینه</th>
                <th>نام هزینه</th>
                <th>مبلغ (تومان)</th>
              </tr>
            </thead>
            <tbody>
              {currentItemCosts.length === 0 ? (
                <tr>
                  <td colSpan={3} className="text-center text-muted py-4">
                    هنوز هزینه‌ای ثبت نشده است
                  </td>
                </tr>
              ) : (
                currentItemCosts.map((item) => (
                  <tr key={item.id}>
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

      {/* دکمه ثبت نهایی زیر جدول */}
      <div className="d-grid">
        <Button
          variant="primary"
          size="lg"
          onClick={handleFinalSave}
          disabled={currentItemCosts.length === 0}
        >
          ثبت نهایی هزینه‌ها برای این محصول
        </Button>
      </div>
    </Container>
  );
};

export default CommercialCostRegistration;
