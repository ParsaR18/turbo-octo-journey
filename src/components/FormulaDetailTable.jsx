// src/components/FormulaDetailTable.jsx
import React from "react";
import { Card, Table, Button } from "react-bootstrap";

const FormulaDetailTable = ({ details, onRemoveDetail, totalPercentage }) => {
  return (
    <Card className="shadow">
      <Card.Header className="bg-info text-white">
        <strong>جزئیات فرمول</strong>
      </Card.Header>
      <Card.Body className="p-0">
        <Table responsive striped hover>
          <thead className="table-dark">
            <tr>
              <th>کد کالا</th>
              <th>نام کالا</th>
              <th>درصد</th>
              <th>عملیات</th>
            </tr>
          </thead>
          <tbody>
            {details.length === 0 ? (
              <tr>
                <td colSpan={4} className="text-center text-muted py-4">
                  هنوز هیچ جزئی اضافه نشده است
                </td>
              </tr>
            ) : (
              details.map((item) => (
                <tr key={item.id}>
                  <td>{item.goodCode}</td>
                  <td>{item.goodName}</td>
                  <td>{item.percentage}%</td>
                  <td>
                    <Button
                      variant="outline-danger"
                      size="sm"
                      onClick={() => onRemoveDetail(item.id)}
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
  );
};

export default FormulaDetailTable;
