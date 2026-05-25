// src/pages/PendingOrders.jsx
import React from "react";
import { Container, Card, Table, Button, Alert } from "react-bootstrap";
import { usePendingOrders } from "../hooks/usePendingOrders";
import { useMessage } from "../hooks/useMessage";

const PendingOrders = () => {
  const { pendingItems, allDtlOrders, handleRegisterFormula } =
    usePendingOrders();
  const [message, setMessage, clearMessage] = useMessage();

  return (
    <Container>
      <h2 className="mb-4 text-center">📋 سفارشات در انتظار تعیین فرمول</h2>

      {message && (
        <Alert variant={message.type} onClose={clearMessage} dismissible>
          {message.text}
        </Alert>
      )}

      <Card className="shadow mb-4">
        <Card.Header className="bg-warning text-dark">
          <strong>⏳ ردیف‌های نیازمند فرمول (وضعیت ۰)</strong>
        </Card.Header>
        <Card.Body className="p-0">
          <Table responsive striped hover>
            <thead className="table-dark">
              <tr>
                <th>کد جزئیات</th>
                <th>کد سفارش</th>
                <th>کد کالا</th>
                <th>مقدار</th>
                <th>فی (تومان)</th>
                <th>عملیات</th>
              </tr>
            </thead>
            <tbody>
              {pendingItems.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center text-muted py-4">
                    هیچ سفارشی در انتظار تعیین فرمول وجود ندارد.
                  </td>
                </tr>
              ) : (
                pendingItems.map((item) => (
                  <tr key={item["کد جزئیات"]}>
                    <td>{item["کد جزئیات"]}</td>
                    <td>{item["کد سفارش"]}</td>
                    <td>{item["کد کالا"]}</td>
                    <td>{item["مقدار"]}</td>
                    <td>{item["فی"].toLocaleString()}</td>
                    <td>
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => handleRegisterFormula(item["کد جزئیات"])}
                      >
                        ثبت فرمول
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      {/* جدول دیباگ (اختیاری) */}
      <Card className="shadow">
        <Card.Header className="bg-info text-white">
          <strong>🐞 همه سفارشات (دیباگ)</strong>
        </Card.Header>
        <Card.Body className="p-0">
          <Table responsive striped hover>
            <thead className="table-dark">
              <tr>
                <th>کد جزئیات</th>
                <th>کد سفارش</th>
                <th>کد کالا</th>
                <th>مقدار</th>
                <th>فی</th>
                <th>وضعیت</th>
              </tr>
            </thead>
            <tbody>
              {allDtlOrders.map((item) => (
                <tr key={item["کد جزئیات"]}>
                  <td>{item["کد جزئیات"]}</td>
                  <td>{item["کد سفارش"]}</td>
                  <td>{item["کد کالا"]}</td>
                  <td>{item["مقدار"]}</td>
                  <td>{item["فی"].toLocaleString()}</td>
                  <td>
                    <span
                      className={
                        item["وضعیت"] === 0 ? "text-danger" : "text-success"
                      }
                    >
                      {item["وضعیت"] === 0 ? "در انتظار" : "تکمیل شده"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default PendingOrders;
