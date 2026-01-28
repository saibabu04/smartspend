import React, { useEffect } from "react";
import CategoryPieChart from "../components/charts/CategoryPieChart";
import MonthlyBarChart from "../components/charts/MonthlyBarChart";


const ReportsPage = () => {
useEffect(() => { document.title = "SmartSpend – Reports"; }, []);


const categoryData = [
{ name: "Food", value: 3500 },
{ name: "Transport", value: 1200 },
{ name: "Shopping", value: 2200 },
{ name: "Bills", value: 2800 },
{ name: "Health", value: 950 },
{ name: "Entertainment", value: 850 },
];


const monthlyData = [
{ month: "Jan", spent: 12500 },
{ month: "Feb", spent: 9800 },
{ month: "Mar", spent: 11200 },
{ month: "Apr", spent: 10100 },
];


return (
<div className="p-10 max-w-6xl mx-auto">
<h1 className="text-4xl font-bold text-green-700 mb-4 text-center">Analytics & Reports</h1>
<p className="text-gray-600 text-lg text-center mb-8">Visual insights to help you understand your financial behavior.</p>


<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
<CategoryPieChart data={categoryData} />
<MonthlyBarChart data={monthlyData} />
</div>
</div>
);
};
export default ReportsPage;