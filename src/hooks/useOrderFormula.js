// src/hooks/useOrderFormula.js
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { loadCombinedData } from "../utils";
import { getTodayDate } from "../utils";
import initialBOM from "../data/BOM.json";

export const useOrderFormula = () => {
  const { dtlOrderId } = useParams();
  const navigate = useNavigate();

  const [bomData] = useState(() => 
    loadCombinedData("bom", initialBOM, "کد فرمول")
  );

  const [selectedFormulas, setSelectedFormulas] = useState({
    body: "",
    engobe: "",
    glaze: "",
    print: "",
  });

  const handleChange = (type, value) => {
    setSelectedFormulas(prev => ({ ...prev, [type]: value }));
  };

  const getFormulasByType = (type) => {
    return bomData.filter(f => f["نوع فرمول"] === type);
  };

  const submitFormula = () => {
    const allSelected = Object.values(selectedFormulas).every(val => val !== "");
    
    if (!allSelected) {
      return { success: false, message: "لطفاً همه نوع فرمول‌ها را انتخاب کنید." };
    }

    const combination = {
      id: Date.now(),
      تاریخ: getTodayDate(),
      "فرمول بدنه": selectedFormulas.body,
      "فرمول انگوپ": selectedFormulas.engobe,
      "فرمول لعاب": selectedFormulas.glaze,
      "فرمول چاپ": selectedFormulas.print,
      "کد جزئیات مرتبط": parseInt(dtlOrderId, 10),
    };

    // ذخیره ترکیب فرمول
    const existing = localStorage.getItem("orderFormulas");
    const combinations = existing ? JSON.parse(existing) : [];
    combinations.push(combination);
    localStorage.setItem("orderFormulas", JSON.stringify(combinations));

    // بروزرسانی وضعیت سفارش
    const storedDtl = localStorage.getItem("dtlOrders");
    if (storedDtl) {
      const dtlOrders = JSON.parse(storedDtl);
      const updated = dtlOrders.map(item =>
        item["کد جزئیات"] === parseInt(dtlOrderId)
          ? { ...item, وضعیت: 1 }
          : item
      );
      localStorage.setItem("dtlOrders", JSON.stringify(updated));
    }

    // ذخیره رابطه BOM و سفارش
    const newBomDtl = {
      ID: Date.now(),
      BOM_ID: combination.id,
      DTLorderID: parseInt(dtlOrderId, 10),
    };
    const storedBomDtl = localStorage.getItem("bom_dtlorder");
    const bomDtlList = storedBomDtl ? JSON.parse(storedBomDtl) : [];
    bomDtlList.push(newBomDtl);
    localStorage.setItem("bom_dtlorder", JSON.stringify(bomDtlList));

    return { 
      success: true, 
      message: `فرمول برای جزئیات ${dtlOrderId} با موفقیت ثبت شد.` 
    };
  };

  return {
    bomData,
    selectedFormulas,
    handleChange,
    getFormulasByType,
    submitFormula,
    dtlOrderId,
    navigate,
  };
};