// src/pages/OrderFormulaRegistration.jsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Container, Card, Form, Button, Alert } from "react-bootstrap";
import { loadData } from "../utils";
import { getTodayDate } from "../utils";
import { useMessage } from "../hooks/useMessage";
import initialBOM from "../data/BOM.json";

const OrderFormulaRegistration = () => {
  const { dtlOrderId } = useParams();
  const navigate = useNavigate();

  const [bomData, setBomData] = useState([]);
  const [selectedFormulas, setSelectedFormulas] = useState({
    body: "",
    engobe: "",
    glaze: "",
    print: "",
  });
  const [message, setMessage, clearMessage] = useMessage();

  // لود به‌روز هر بار که کامپوننت mount می‌شود
  useEffect(() => {
    const stored = loadData("bom", []);
    const combined = [...initialBOM, ...stored];

    // حذف تکراری‌ها بر اساس کد فرمول
    const uniqueBom = combined.filter(
      (item, index, self) =>
        index === self.findIndex((t) => t["کد فرمول"] === item["کد فرمول"]),
    );

    console.log("📌 Loaded BOM Data:", uniqueBom.length, "items");
    setBomData(uniqueBom);
  }, []);

  const handleChange = (type, value) => {
    setSelectedFormulas((prev) => ({ ...prev, [type]: value }));
  };

  const getFormulasByType = (type) => {
    return bomData.filter((f) => f["نوع فرمول"] === type);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const allSelected = Object.values(selectedFormulas).every(
      (val) => val !== "",
    );
    if (!allSelected) {
      setMessage({
        type: "danger",
        text: "لطفاً همه نوع فرمول‌ها را انتخاب کنید.",
      });
      return;
    }

    const combination = {
      id: Date.now(),
      تاریخ: getTodayDate(),
      "فرمول بدنه": selectedFormulas.body,
      "فرمول انگوپ": selectedFormulas.engobe,
      "فرمول لعاب": selectedFormulas.glaze,
      "فرمول چاپ": selectedFormulas.print,
      "کد جزئیات مرتبط": parseInt(dtlOrderId, 10),
    };

    // ذخیره
    const existing = loadData("orderFormulas", []);
    existing.push(combination);
    localStorage.setItem("orderFormulas", JSON.stringify(existing));

    // بروزرسانی وضعیت
    const storedDtl = loadData("dtlOrders", []);
    const updated = storedDtl.map((item) =>
      item["کد جزئیات"] === parseInt(dtlOrderId, 10)
        ? { ...item, وضعیت: 1 }
        : item,
    );
    localStorage.setItem("dtlOrders", JSON.stringify(updated));

    setMessage({
      type: "success",
      text: `فرمول برای جزئیات ${dtlOrderId} ثبت شد.`,
    });

    setTimeout(() => navigate("/pending-orders"), 2000);
  };

  return (
    <Container>
      <h2 className="mb-4 text-center">
        🧪 ثبت فرمول برای جزئیات سفارش #{dtlOrderId}
      </h2>

      {message && (
        <Alert variant={message.type} onClose={clearMessage} dismissible>
          {message.text}
        </Alert>
      )}

      <Card className="shadow">
        <Card.Header className="bg-success text-white">
          <strong>⚙️ انتخاب فرمول‌های محصول</strong>
        </Card.Header>
        <Card.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>۱. فرمول بدنه</Form.Label>
              <Form.Select
                value={selectedFormulas.body}
                onChange={(e) => handleChange("body", e.target.value)}
                required
              >
                <option value="">-- انتخاب کنید --</option>
                {getFormulasByType("بدنه").map((f) => (
                  <option key={f["کد فرمول"]} value={f["کد فرمول"]}>
                    {f["کد فرمول"]} - {f["نام فرمول"]}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>۲. فرمول انگوپ</Form.Label>
              <Form.Select
                value={selectedFormulas.engobe}
                onChange={(e) => handleChange("engobe", e.target.value)}
                required
              >
                <option value="">-- انتخاب کنید --</option>
                {getFormulasByType("انگوپ").map((f) => (
                  <option key={f["کد فرمول"]} value={f["کد فرمول"]}>
                    {f["کد فرمول"]} - {f["نام فرمول"]}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>۳. فرمول لعاب</Form.Label>
              <Form.Select
                value={selectedFormulas.glaze}
                onChange={(e) => handleChange("glaze", e.target.value)}
                required
              >
                <option value="">-- انتخاب کنید --</option>
                {getFormulasByType("لعاب").map((f) => (
                  <option key={f["کد فرمول"]} value={f["کد فرمول"]}>
                    {f["کد فرمول"]} - {f["نام فرمول"]}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label>۴. فرمول چاپ</Form.Label>
              <Form.Select
                value={selectedFormulas.print}
                onChange={(e) => handleChange("print", e.target.value)}
                required
              >
                <option value="">-- انتخاب کنید --</option>
                {getFormulasByType("چاپ").map((f) => (
                  <option key={f["کد فرمول"]} value={f["کد فرمول"]}>
                    {f["کد فرمول"]} - {f["نام فرمول"]}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            <div className="d-grid">
              <Button variant="success" type="submit" size="lg">
                ثبت ترکیب فرمول
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default OrderFormulaRegistration;
