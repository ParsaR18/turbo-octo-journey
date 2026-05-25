// src/hooks/useFormula.js
import { useState } from "react";
import { usePersistedState } from "../utils";
import { getTodayDate } from "../utils";
import { generateUniqueCode, reindexArray } from "../utils";
import { loadData } from "../utils";
import initialGoods from "../data/Goods.json";

export const useFormula = () => {
  const [bomList, setBomList] = usePersistedState("bom", []);
  const [dtlbomList, setDtlBomList] = usePersistedState("dtlbom", []);
  const [goods] = useState(() => loadData("goods", initialGoods));

  const [details, setDetails] = useState([]);
  const [formulaName, setFormulaName] = useState("");
  const [formulaType, setFormulaType] = useState("");

  const totalPercentage = details.reduce((sum, item) => sum + item.percentage, 0);

  const addDetail = (goodCode, percentage) => {
    const good = goods.find(g => g["کد کالا"] === parseInt(goodCode));
    const newDetail = {
      id: Date.now(),
      goodCode: parseInt(goodCode),
      goodName: good ? good["نام طرح"] : "نامشخص",
      percentage: parseFloat(percentage),
    };
    setDetails(prev => [...prev, newDetail]);
  };

  const removeDetail = (id) => {
    setDetails(prev => reindexArray(
      prev.filter(d => d.id !== id),
      "id"
    ));
  };

  const resetForm = () => {
    setFormulaName("");
    setFormulaType("");
    setDetails([]);
  };

  const submitFormula = () => {
    if (!formulaName.trim() || !formulaType || details.length === 0 || totalPercentage !== 100) {
      return { success: false, message: "لطفاً همه فیلدها را به درستی پر کنید." };
    }

    const typeConfig = {
      بدنه: { prefix: "B-", start: 101, end: 199 },
      انگوپ: { prefix: "E-", start: 201, end: 299 },
      لعاب: { prefix: "G-", start: 301, end: 399 },
      چاپ: { prefix: "P-", start: 401, end: 499 },
    };

    const config = typeConfig[formulaType];
    const existingCodes = bomList
      .filter(b => b["نوع فرمول"] === formulaType)
      .map(b => b["کد فرمول"]);

    const newCode = generateUniqueCode(config.prefix, existingCodes, config.start, config.end);

    if (!newCode) {
      return { success: false, message: `ظرفیت کدهای نوع ${formulaType} پر شده است.` };
    }

    const newBom = {
      "کد فرمول": newCode,
      "نام فرمول": formulaName.trim(),
      تاریخ: getTodayDate(),
      "نوع فرمول": formulaType,
    };

    const maxDtlId = dtlbomList.length > 0 ? Math.max(...dtlbomList.map(d => d.ID)) : 0;
    const newDtls = details.map((item, idx) => ({
      ID: maxDtlId + idx + 1,
      "کد فرمول": newCode,
      "کد کالا": item.goodCode,
      درصد: item.percentage,
    }));

    setBomList(prev => [...prev, newBom]);
    setDtlBomList(prev => [...prev, ...newDtls]);

    return { success: true, message: `فرمول "${formulaName}" با کد ${newCode} ثبت شد.` };
  };

  return {
    bomList,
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
  };
};