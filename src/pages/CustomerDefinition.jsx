import React, { useState } from "react";
import { Container, Card, Form, Button, Table, Alert } from "react-bootstrap";
import { usePersistedState } from "../utils/storageUtils";
import { useMessage } from "../hooks/useMessage";
import initialCustomers from "../data/Customer.json";

const CustomerDefinition = () => {
  const [customers, setCustomers] = usePersistedState(
    "customers",
    initialCustomers,
  );
  const [message, setMessage] = useMessage();

  const [name, setName] = useState("");
  const [nationalCode, setNationalCode] = useState("");
  const [mobile, setMobile] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !nationalCode.trim() || !mobile.trim()) {
      setMessage({ type: "danger", text: "لطفاً همه فیلدها را پر کنید." });
      return;
    }

    const maxCode =
      customers.length > 0
        ? Math.max(...customers.map((c) => c["کد مشتری"]))
        : 10000;
    const newCustomer = {
      "کد مشتری": maxCode + 1,
      "نام مشتری": name,
      "کد ملی": nationalCode,
      "شماره موبایل": mobile,
    };
    setCustomers((prev) => [...prev, newCustomer]);
    setMessage({
      type: "success",
      text: `مشتری "${name}" با کد ${newCustomer["کد مشتری"]} ثبت شد.`,
    });

    setName("");
    setNationalCode("");
    setMobile("");
  };

  const handleDelete = (customerCode) => {
    setCustomers((prev) => prev.filter((c) => c["کد مشتری"] !== customerCode));
    setMessage({ type: "info", text: `مشتری با کد ${customerCode} حذف شد.` });
  };

  return (
    <Container>
      <h2 className="mb-4 text-center">👥 تعریف مشتری جدید</h2>

      {message && (
        <Alert
          variant={message.type}
          onClose={() => setMessage(null)}
          dismissible
        >
          {message.text}
        </Alert>
      )}

      <Card className="shadow mb-4">
        <Card.Header className="bg-success text-white">
          <strong>➕ اطلاعات مشتری</strong>
        </Card.Header>
        <Card.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="customerName">
              <Form.Label>نام مشتری</Form.Label>
              <Form.Control
                type="text"
                placeholder="نام و نام خانوادگی"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="nationalCode">
              <Form.Label>کد ملی</Form.Label>
              <Form.Control
                type="text"
                placeholder="کد ملی 10 رقمی"
                value={nationalCode}
                onChange={(e) => setNationalCode(e.target.value)}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="mobile">
              <Form.Label>شماره موبایل</Form.Label>
              <Form.Control
                type="tel"
                placeholder="09xxxxxxxxx"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                required
              />
            </Form.Group>
            <div className="d-grid">
              <Button variant="success" type="submit">
                ثبت مشتری
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>

      <Card className="shadow">
        <Card.Header className="bg-info text-white d-flex justify-content-between align-items-center">
          <strong>📋 مشتریان ثبت‌شده</strong>
          <small className="text-dark">(در حافظه مرورگر ذخیره می‌شوند)</small>
        </Card.Header>
        <Card.Body className="p-0">
          <Table responsive striped hover className="mb-0">
            <thead className="table-dark">
              <tr>
                <th>کد مشتری</th>
                <th>نام مشتری</th>
                <th>کد ملی</th>
                <th>شماره موبایل</th>
                <th>عملیات</th>
              </tr>
            </thead>
            <tbody>
              {customers.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center text-muted">
                    هیچ مشتری ثبت نشده است
                  </td>
                </tr>
              ) : (
                customers.map((c) => (
                  <tr key={c["کد مشتری"]}>
                    <td>{c["کد مشتری"]}</td>
                    <td>{c["نام مشتری"]}</td>
                    <td>{c["کد ملی"]}</td>
                    <td>{c["شماره موبایل"]}</td>
                    <td>
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => handleDelete(c["کد مشتری"])}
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
    </Container>
  );
};

export default CustomerDefinition;
