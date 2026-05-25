import React, { useState } from "react";
import { Container, Card, Form, Button, Table, Alert } from "react-bootstrap";
import { usePersistedState } from "../utils/storageUtils";
import { useMessage } from "../hooks/useMessage";
import initialGoods from "../data/Goods.json";

const ProductDefinition = () => {
  const [goods, setGoods] = usePersistedState("goods", initialGoods);
  const [message, setMessage] = useMessage();

  const [productCode, setProductCode] = useState("");
  const [productName, setProductName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!productCode.trim() || !productName.trim()) {
      setMessage({ type: "danger", text: "کد کالا و نام کالا الزامی هستند." });
      return;
    }
    const code = parseInt(productCode, 10);
    if (goods.some((g) => g["کد کالا"] === code)) {
      setMessage({ type: "danger", text: "این کد کالا قبلاً تعریف شده است." });
      return;
    }

    const newGood = {
      "کد کالا": code,
      "نام طرح": productName,
      فی: price,
      شرح: description,
    };
    setGoods((prev) => [...prev, newGood]);
    setMessage({
      type: "success",
      text: `کالای "${productName}" با کد ${code} ثبت شد.`,
    });

    setProductCode("");
    setProductName("");
    setDescription("");
    setPrice(0);
  };

  const handleDelete = (code) => {
    setGoods((prev) => prev.filter((g) => g["کد کالا"] !== code));
    setMessage({ type: "info", text: `کالا با کد ${code} حذف شد.` });
  };

  return (
    <Container>
      <h2 className="mb-4 text-center">📝 تعریف کالا / طرح جدید</h2>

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
        <Card.Header className="bg-primary text-white">
          <strong>➕ اطلاعات کالا</strong>
        </Card.Header>
        <Card.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="productCode">
              <Form.Label>کد کالا</Form.Label>
              <Form.Control
                type="number"
                placeholder="مثلاً 101"
                value={productCode}
                onChange={(e) => setProductCode(e.target.value)}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="productName">
              <Form.Label>نام کالا (طرح)</Form.Label>
              <Form.Control
                type="text"
                placeholder="نام کالا را وارد کنید"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="description">
              <Form.Label>شرح کالا</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                placeholder="توضیحات اختیاری"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="price">
              <Form.Label>فی (قیمت واحد - تومان)</Form.Label>
              <Form.Control
                type="number"
                min="0"
                value={price}
                onChange={(e) => setPrice(parseInt(e.target.value, 10) || 0)}
                required
              />
            </Form.Group>
            <div className="d-grid">
              <Button variant="success" type="submit">
                ثبت کالا
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>

      <Card className="shadow">
        <Card.Header className="bg-info text-white d-flex justify-content-between align-items-center">
          <strong>📋 کالاهای ثبت‌شده</strong>
          <small className="text-dark">(در حافظه مرورگر ذخیره می‌شوند)</small>
        </Card.Header>
        <Card.Body className="p-0">
          <Table responsive striped hover className="mb-0">
            <thead className="table-dark">
              <tr>
                <th>کد کالا</th>
                <th>نام کالا</th>
                <th>فی (تومان)</th>
                <th>شرح</th>
                <th>عملیات</th>
              </tr>
            </thead>
            <tbody>
              {goods.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center text-muted">
                    هیچ کالایی ثبت نشده است
                  </td>
                </tr>
              ) : (
                goods.map((g) => (
                  <tr key={g["کد کالا"]}>
                    <td>{g["کد کالا"]}</td>
                    <td>{g["نام طرح"]}</td>
                    <td>{g["فی"].toLocaleString()}</td>
                    <td>{g["شرح"] || "---"}</td>
                    <td>
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => handleDelete(g["کد کالا"])}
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

export default ProductDefinition;
