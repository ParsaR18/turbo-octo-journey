// src/components/FormulaHeader.jsx
import React from "react";
import { Card, Form, Row, Col } from "react-bootstrap";

const FormulaHeader = ({
  formulaName,
  setFormulaName,
  formulaType,
  setFormulaType,
}) => {
  return (
    <Card className="shadow mb-4">
      <Card.Body>
        <Row>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>نام فرمول</Form.Label>
              <Form.Control
                type="text"
                placeholder="نام فرمول را وارد کنید"
                value={formulaName}
                onChange={(e) => setFormulaName(e.target.value)}
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>نوع فرمول</Form.Label>
              <Form.Select
                value={formulaType}
                onChange={(e) => setFormulaType(e.target.value)}
              >
                <option value="">-- انتخاب کنید --</option>
                <option value="بدنه">بدنه</option>
                <option value="انگوپ">انگوپ</option>
                <option value="لعاب">لعاب</option>
                <option value="چاپ">چاپ</option>
              </Form.Select>
            </Form.Group>
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
};

export default FormulaHeader;
