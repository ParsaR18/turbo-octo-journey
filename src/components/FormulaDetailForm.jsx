// src/components/FormulaDetailForm.jsx
import React from "react";
import { Card, Row, Col, Form, Button } from "react-bootstrap";

const FormulaDetailForm = ({
  goods,
  selectedGood,
  setSelectedGood,
  percentage,
  setPercentage,
  onAddDetail,
  totalPercentage,
}) => {
  return (
    <Card className="shadow mb-4">
      <Card.Header className="bg-info text-white">
        <strong>➕ افزودن جزء به فرمول</strong>
      </Card.Header>
      <Card.Body>
        <Row className="align-items-end">
          <Col md={5}>
            <Form.Group>
              <Form.Label>کد کالا / ماده اولیه</Form.Label>
              <Form.Select
                value={selectedGood}
                onChange={(e) => setSelectedGood(e.target.value)}
              >
                <option value="">-- انتخاب کنید --</option>
                {goods.map((g) => (
                  <option key={g["کد کالا"]} value={g["کد کالا"]}>
                    {g["کد کالا"]} - {g["نام طرح"]}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
          </Col>
          <Col md={3}>
            <Form.Group>
              <Form.Label>درصد (%)</Form.Label>
              <Form.Control
                type="number"
                step="0.01"
                min="0"
                max="100"
                value={percentage}
                onChange={(e) => setPercentage(e.target.value)}
                placeholder="%"
              />
            </Form.Group>
          </Col>
          <Col md={2}>
            <Button variant="success" onClick={onAddDetail} className="w-100">
              افزودن
            </Button>
          </Col>
          <Col md={2} className="text-center">
            <strong
              className={
                totalPercentage === 100 ? "text-success" : "text-danger"
              }
            >
              مجموع: {totalPercentage}%
            </strong>
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
};

export default FormulaDetailForm;
