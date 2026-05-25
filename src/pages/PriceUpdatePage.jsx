import React, { useState } from "react";
import { Container, Table, Form, Button, Alert } from "react-bootstrap";
import { usePersistedState } from "../utils/storageUtils";
import { useMessage } from "../hooks/useMessage";
import initialGoods from "../data/Goods.json";

const PriceUpdatePage = () => {
  const [goods, setGoods] = usePersistedState("goods", initialGoods);
  const [editingPrices, setEditingPrices] = useState({});
  const [message, setMessage] = useMessage();

  const handlePriceChange = (code, newPrice) => {
    setEditingPrices((prev) => ({ ...prev, [code]: newPrice }));
  };

  const handleSubmitPrice = (code) => {
    const newPrice = parseInt(editingPrices[code], 10);
    if (isNaN(newPrice) || newPrice < 0) {
      setMessage({ type: "danger", text: `قیمت نامعتبر برای کد ${code}` });
      return;
    }

    setGoods((prev) =>
      prev.map((item) =>
        item["کد کالا"] === code ? { ...item, فی: newPrice } : item,
      ),
    );
    setEditingPrices((prev) => {
      const { [code]: _, ...rest } = prev;
      return rest;
    });
    setMessage({ type: "success", text: `قیمت کالا با کد ${code} به‌روز شد.` });
  };

  return (
    <Container>
      <h2 className="mb-4 text-center">💰 بروزرسانی قیمت مواد اولیه</h2>

      {message && (
        <Alert
          variant={message.type}
          onClose={() => setMessage(null)}
          dismissible
        >
          {message.text}
        </Alert>
      )}

      <Table responsive striped hover className="shadow">
        <thead className="table-dark">
          <tr>
            <th>کد کالا</th>
            <th>نام کالا</th>
            <th>فی فعلی (تومان)</th>
            <th>قیمت جدید</th>
            <th>عملیات</th>
          </tr>
        </thead>
        <tbody>
          {goods.map((item) => (
            <tr key={item["کد کالا"]}>
              <td>{item["کد کالا"]}</td>
              <td>{item["نام طرح"]}</td>
              <td>{item["فی"].toLocaleString()}</td>
              <td>
                <Form.Control
                  type="number"
                  min="0"
                  value={editingPrices[item["کد کالا"]] ?? ""}
                  placeholder="قیمت جدید"
                  onChange={(e) =>
                    handlePriceChange(item["کد کالا"], e.target.value)
                  }
                />
              </td>
              <td>
                <Button
                  variant="success"
                  size="sm"
                  onClick={() => handleSubmitPrice(item["کد کالا"])}
                >
                  ثبت قیمت جدید
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
};

export default PriceUpdatePage;
