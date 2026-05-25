// src/pages/CommercialCostRegistration.jsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Container, Card, Form, Button, Alert, Table } from "react-bootstrap";
import { loadData } from "../utils";
import { usePersistedState } from "../utils";
import { useMessage } from "../hooks/useMessage";
import initialHazine from "../data/hazine.json";

const CommercialCostRegistration = () => {
  const { dtlOrderId } = useParams();
  const navigate = useNavigate();

  const [hazineList] = useState(initialHazine);
  const [addedCosts, setAddedCosts] = usePersistedState("orderCosts", []);
  const [message, setMessage, clearMessage] = useMessage();

  const [selectedCostCode, setSelectedCostCode] = useState("");
  const [costAmount, setCostAmount] = useState("");

  // فقط هزینه‌های مربوط به این جزئیات خاص
  const currentCosts = addedCosts.filter(
    (c) => c.dtlOrderId === parseInt(dtlOrderId),
  );

  const handleAddCost = () => {
    if (!selectedCostCode || !costAmount) {
      setMessage({
        type: "danger",
        text: "لطفاً نوع هزینه و مبلغ را وارد کنید.",
      });
      return;
    }

    const selectedCost = hazineList.find(
      (c) => c["کد هزینه"] === selectedCostCode,
    );

    const newCost = {
      id: Date.now(),
      dtlOrderId: parseInt(dtlOrderId),
      orderCode: "", // بعداً قابل بهبود
      productName: "",
      costCode: selectedCost["کد هزینه"],
      costName: selectedCost["نام هزینه"],
      amount: parseInt(costAmount),
    };

    setAddedCosts((prev) => [...prev, newCost]);
    setMessage({ type: "success", text: "هزینه اضافه شد." });
    setSelectedCostCode("");
    setCostAmount("");
  };

  const handleDeleteCost = (id) => {
    setAddedCosts((prev) => prev.filter((cost) => cost.id !== id));
    setMessage({ type: "info", text: "هزینه حذف شد." });
  };

  const handleFinalSave = () => {
    if (currentCosts.length === 0) {
      setMessage({ type: "warning", text: "هیچ هزینه‌ای ثبت نشده است." });
      return;
    }

    setMessage({
      type: "success",
      text: `${currentCosts.length} هزینه برای این محصول با موفقیت ثبت نهایی شد.`,
    });

    // پاکسازی جدول بعد از ثبت نهایی
    setTimeout(() => {
      navigate("/commercial-costs");
    }, 1500);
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

      {/* فرم ثبت هزینه */}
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

      {/* جدول هزینه‌های این محصول */}
      <Card className="shadow mb-4">
        <Card.Header className="bg-info text-white">
          <strong>
            هزینه‌های ثبت شده برای این محصول ({currentCosts.length} مورد)
          </strong>
        </Card.Header>
        <Card.Body className="p-0">
          <Table responsive striped hover>
            <thead className="table-dark">
              <tr>
                <th>کد هزینه</th>
                <th>نام هزینه</th>
                <th>مبلغ (تومان)</th>
                <th>عملیات</th>
              </tr>
            </thead>
            <tbody>
              {currentCosts.length === 0 ? (
                <tr>
                  <td colSpan={4} className="text-center text-muted py-4">
                    هنوز هزینه‌ای ثبت نشده است
                  </td>
                </tr>
              ) : (
                currentCosts.map((item) => (
                  <tr key={item.id}>
                    <td>{item.costCode}</td>
                    <td>{item.costName}</td>
                    <td>{item.amount.toLocaleString()}</td>
                    <td>
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => handleDeleteCost(item.id)}
                      >
                        حذف
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      {/* دکمه ثبت نهایی */}
      <div className="d-grid">
        <Button
          variant="primary"
          size="lg"
          onClick={handleFinalSave}
          disabled={currentCosts.length === 0}
        >
          ثبت نهایی هزینه‌ها برای این محصول
        </Button>
      </div>
    </Container>
  );
};

export default CommercialCostRegistration;
