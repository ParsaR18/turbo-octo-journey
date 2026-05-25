// src/hooks/useCommercialCost.js
import { useState } from "react";
import { usePersistedState } from "../utils";
import { loadData } from "../utils";
import initialHazine from "../data/hazine.json";

export const useCommercialCost = () => {
  const [hazineList] = useState(initialHazine);
  const [addedCosts, setAddedCosts] = usePersistedState("orderCosts", []);

  const addCost = (dtlOrderId, orderCode, productName, costCode, amount) => {
    const selectedCost = hazineList.find(c => c["کد هزینه"] === costCode);
    if (!selectedCost) return false;

    const newCost = {
      id: Date.now(),
      dtlOrderId: parseInt(dtlOrderId),
      orderCode,
      productName: productName || "---",
      costCode: selectedCost["کد هزینه"],
      costName: selectedCost["نام هزینه"],
      amount: parseInt(amount),
      تاریخ: new Date().toISOString().slice(0, 10),
    };

    setAddedCosts(prev => [...prev, newCost]);
    return true;
  };

  return { hazineList, addedCosts, addCost };
};