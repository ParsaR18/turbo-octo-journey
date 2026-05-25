// src/hooks/usePendingOrders.js
import { useState } from "react";
import { loadData } from "../utils";
import { useNavigate } from "react-router-dom";

export const usePendingOrders = () => {
  const navigate = useNavigate();
  const [dtlOrders] = useState(() => loadData("dtlOrders", []));

  const pendingItems = dtlOrders.filter((item) => item["وضعیت"] === 0);

  const handleRegisterFormula = (dtlOrderId) => {
    navigate(`/order-formula/${dtlOrderId}`);
  };

  return {
    pendingItems,
    allDtlOrders: dtlOrders,
    handleRegisterFormula,
  };
};