// src/components/OrderItemsTable.jsx
import React from "react";
import { Card, Table, Button } from "react-bootstrap";

const OrderItemsTable = ({ orderItems, onRemoveItem, orderTotal }) => {
  return (
    <Card className="shadow mb-4">
      <Card.Header className="bg-warning text-dark">
        <strong>📦 اقلام سفارش جاری</strong>
      </Card.Header>
      <Card.Body className="p-0">
        <Table responsive striped hover className="mb-0">
          <thead className="table-dark">
            <tr>
              <th>ردیف</th>
              <th>کد کالا</th>
              <th>مقدار</th>
              <th>فی (تومان)</th>
              <th>جمع کل (تومان)</th>
              <th>عملیات</th>
            </tr>
          </thead>
          <tbody>
            {orderItems.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center text-muted py-4">
                  هنوز هیچ کالایی به سفارش اضافه نشده است
                </td>
              </tr>
            ) : (
              orderItems.map((item) => (
                <tr key={item.rowId}>
                  <td>{item.rowId}</td>
                  <td>{item.productCode}</td>
                  <td>{item.quantity}</td>
                  <td>{item.unitPrice.toLocaleString()}</td>
                  <td>{item.total.toLocaleString()}</td>
                  <td>
                    <Button
                      variant="outline-danger"
                      size="sm"
                      onClick={() => onRemoveItem(item.rowId)}
                    >
                      حذف
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>

          {orderItems.length > 0 && (
            <tfoot className="table-light">
              <tr>
                <td colSpan={4} className="text-end fw-bold">
                  مجموع کل سفارش:
                </td>
                <td className="fw-bold fs-5">
                  {orderTotal.toLocaleString()} تومان
                </td>
                <td></td>
              </tr>
            </tfoot>
          )}
        </Table>
      </Card.Body>
    </Card>
  );
};

export default OrderItemsTable;
