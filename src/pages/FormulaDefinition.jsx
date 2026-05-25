// src/pages/FormulaDefinition.jsx
import React, { useState } from "react";
import { Container, Card, Button, Alert, Row, Col } from "react-bootstrap";
import { useFormula } from "../hooks/useFormula";
import { useMessage } from "../hooks/useMessage";
import FormulaHeader from "../components/FormulaHeader";
import FormulaDetailForm from "../components/FormulaDetailForm";
import FormulaDetailTable from "../components/FormulaDetailTable";

const FormulaDefinition = () => {
  const {
    goods,
    details,
    formulaName,
    formulaType,
    totalPercentage,
    setFormulaName,
    setFormulaType,
    addDetail,
    removeDetail,
    submitFormula,
    resetForm,
  } = useFormula();

  const [message, setMessage, clearMessage] = useMessage();
  const [selectedGood, setSelectedGood] = useState("");
  const [percentage, setPercentage] = useState("");

  const handleAddDetail = (e) => {
    e.preventDefault();
    if (!selectedGood || !percentage) return;

    addDetail(selectedGood, percentage);
    setSelectedGood("");
    setPercentage("");
  };

  const handleSubmit = () => {
    const result = submitFormula();
    setMessage({
      type: result.success ? "success" : "danger",
      text: result.message,
    });

    if (result.success) {
      resetForm();
      setSelectedGood("");
      setPercentage("");
    }
  };

  return (
    <Container fluid>
      <h2 className="mb-4 text-center">🧪 تعریف فرمول جدید</h2>

      {message && (
        <Alert variant={message.type} onClose={clearMessage} dismissible>
          {message.text}
        </Alert>
      )}

      <FormulaHeader
        formulaName={formulaName}
        setFormulaName={setFormulaName}
        formulaType={formulaType}
        setFormulaType={setFormulaType}
      />

      <Row className="mt-4">
        <Col lg={12}>
          <FormulaDetailForm
            goods={goods}
            selectedGood={selectedGood}
            setSelectedGood={setSelectedGood}
            percentage={percentage}
            setPercentage={setPercentage}
            onAddDetail={handleAddDetail}
            totalPercentage={totalPercentage}
          />
        </Col>
      </Row>

      <FormulaDetailTable
        details={details}
        onRemoveDetail={removeDetail}
        totalPercentage={totalPercentage}
      />

      <div className="d-grid mt-4">
        <Button
          variant="primary"
          size="lg"
          onClick={handleSubmit}
          disabled={totalPercentage !== 100 || details.length === 0}
        >
          ثبت فرمول نهایی
        </Button>
      </div>
    </Container>
  );
};

export default FormulaDefinition;
