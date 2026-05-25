import React, { useState } from "react";
import { Container, Table, Card } from "react-bootstrap";
import { loadData } from "../utils/storageUtils";

const OrderViewPage = () => {
  const [dtlOrders] = useState(() => loadData("dtlOrders", []));

  const statusText = (s) => {
    if (s === 0) return "در انتظار فرمول";
    if (s === 1) return "آماده تولید";
    if (s === 2) return "تولید شده";
    return "نامشخص";
  };

  return (
    <Container>
      <h2 className="mb-4 text-center">📦 لیست کلیه سفارشات</h2>
      <Card className="shadow">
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
            {dtlOrders.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center">
                  هیچ سفارشی یافت نشد
                </td>
              </tr>
            ) : (
              dtlOrders.map((item) => (
                <tr key={item["کد جزئیات"]}>
                  <td>{item["کد جزئیات"]}</td>
                  <td>{item["کد سفارش"]}</td>
                  <td>{item["کد کالا"]}</td>
                  <td>{item["مقدار"]}</td>
                  <td>{item["فی"].toLocaleString()}</td>
                  <td>{statusText(item["وضعیت"])}</td>
                </tr>
              ))
            )}
          </tbody>
        </Table>
      </Card>
    </Container>
  );
};

export default OrderViewPage;
