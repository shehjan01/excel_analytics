import React, { useState } from 'react';

// MUI Icons - These are purely visual components
import InsertChartIcon from '@mui/icons-material/InsertChart';
import DataObjectIcon from '@mui/icons-material/DataObject';
import TableChartIcon from '@mui/icons-material/TableChart';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';

// Chart.js and react-chartjs-2 imports remain as they are for data visualization
import { Bar, Line, Pie } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend } from 'chart.js';

// Register all required Chart.js components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend);

// --- Simple AlertMessage Component (Tailwind CSS) ---
const AlertMessage = ({ type, message }) => {
    if (!message) return null;
    let bgColor, textColor, borderColor;
    switch (type) {
        case 'error':
            bgColor = 'bg-red-100';
            textColor = 'text-red-800';
            borderColor = 'border-red-400';
            break;
        case 'info':
            bgColor = 'bg-blue-100';
            textColor = 'text-blue-800';
            borderColor = 'border-blue-400';
            break;
        case 'success':
            bgColor = 'bg-green-100';
            textColor = 'text-green-800';
            borderColor = 'border-green-400';
            break;
        default:
            bgColor = 'bg-gray-100';
            textColor = 'text-gray-800';
            borderColor = 'border-gray-400';
    }
    return (
        <div className={`p-4 mb-4 rounded-lg border ${bgColor} ${textColor} text-center font-medium shadow-sm`} role="alert">
            {message}
        </div>
    );
};

// --- Simple MUI Logo Component (SVG) ---
const MuiLogo = () => (
    <svg className="w-6 h-6 text-blue-600" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
    </svg>
);


function ManualChartPage() {
    const [chartType, setChartType] = useState('bar');
    const [labelsInput, setLabelsInput] = useState('');
    const [dataInput, setDataInput] = useState('');
    const [error, setError] = useState('');
    const [chartData, setChartData] = useState(null);
    const [tabValue, setTabValue] = useState(0); // 0: Data Input, 1: Chart

    const [tableRows, setTableRows] = useState([{ label: '', value: '' }]);

    const handleTabChange = (newValue) => {
        setTabValue(newValue);
    };

    const handleAddRow = () => {
        setTableRows([...tableRows, { label: '', value: '' }]);
    };

    const handleDeleteRow = (index) => {
        if (tableRows.length > 1) { // Ensure at least one row remains
            const newRows = tableRows.filter((_, i) => i !== index);
            setTableRows(newRows);
        } else {
            setError("Cannot delete the last row. Please clear inputs if you wish to start over.");
        }
    };

    const handleRowChange = (index, field, value) => {
        const newRows = [...tableRows];
        newRows[index][field] = value;
        setTableRows(newRows);
    };

    const generateChartFromTable = () => {
        setError('');
        const labels = [];
        const data = [];
        let hasValidData = false;

        tableRows.forEach(row => {
            const label = row.label.trim();
            const value = parseFloat(row.value.trim());

            if (label && !isNaN(value)) {
                labels.push(label);
                data.push(value);
                hasValidData = true;
            }
        });

        if (!hasValidData) {
            setError('Please enter at least one valid label and numerical value pair in the table.');
            setChartData(null);
            return;
        }

        setChartData({
            labels: labels,
            datasets: [{
                label: 'Manual Data',
                data: data,
                backgroundColor: [
                    'rgba(79, 70, 229, 0.8)', // indigo-600
                    'rgba(236, 72, 153, 0.8)', // pink-500
                    'rgba(168, 85, 247, 0.8)', // purple-500
                    'rgba(34, 197, 94, 0.8)',  // green-500
                    'rgba(251, 191, 36, 0.8)', // amber-400
                    'rgba(59, 130, 246, 0.8)', // blue-500
                    'rgba(244, 63, 94, 0.8)',  // rose-500
                    'rgba(6, 182, 212, 0.8)',  // cyan-500
                ],
                borderColor: [
                    'rgba(79, 70, 229, 1)',
                    'rgba(236, 72, 153, 1)',
                    'rgba(168, 85, 247, 1)',
                    'rgba(34, 197, 94, 1)',
                    'rgba(251, 191, 36, 1)',
                    'rgba(59, 130, 246, 1)',
                    'rgba(244, 63, 94, 1)',
                    'rgba(6, 182, 212, 1)',
                ],
                borderWidth: 1,
            }],
        });
        setTabValue(1);
    };

    const generateChartFromString = () => {
        setError('');
        const labels = labelsInput.split(',').map(l => l.trim()).filter(l => l !== '');
        const data = dataInput.split(',').map(d => parseFloat(d.trim())).filter(d => !isNaN(d));

        if (labels.length === 0 || data.length === 0) {
            setError('Please enter valid comma-separated labels and numerical data.');
            setChartData(null);
            return;
        }
        if (labels.length !== data.length) {
            setError('Number of labels must match the number of data points.');
            setChartData(null);
            return;
        }

        setChartData({
            labels: labels,
            datasets: [{
                label: 'Manual Data',
                data: data,
                backgroundColor: [
                    'rgba(79, 70, 229, 0.8)',
                    'rgba(236, 72, 153, 0.8)',
                    'rgba(168, 85, 247, 0.8)',
                    'rgba(34, 197, 94, 0.8)',
                    'rgba(251, 191, 36, 0.8)',
                    'rgba(59, 130, 246, 0.8)',
                    'rgba(244, 63, 94, 0.8)',
                    'rgba(6, 182, 212, 0.8)',
                ],
                borderColor: [
                    'rgba(79, 70, 229, 1)',
                    'rgba(236, 72, 153, 1)',
                    'rgba(168, 85, 247, 1)',
                    'rgba(34, 197, 94, 1)',
                    'rgba(251, 191, 36, 1)',
                    'rgba(59, 130, 246, 1)',
                    'rgba(244, 63, 94, 1)',
                    'rgba(6, 182, 212, 1)',
                ],
                borderWidth: 1,
            }],
        });
        setTabValue(1);
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top',
                labels: {
                    font: {
                        size: 14,
                        weight: 'bold',
                    },
                    color: '#4A5568',
                }
            },
            title: {
                display: true,
                text: 'Manual Data Chart',
                font: {
                    size: 18,
                    weight: 'bold',
                },
                color: '#2D3748',
            },
            tooltip: {
                backgroundColor: 'rgba(30, 58, 138, 0.9)',
                bodyFont: {
                    size: 14,
                },
                titleFont: {
                    size: 16,
                    weight: 'bold',
                },
                boxPadding: 8,
            }
        },
        scales: {
            x: {
                ticks: {
                    color: '#718096',
                },
                grid: {
                    color: 'rgba(226, 232, 240, 0.5)',
                }
            },
            y: {
                ticks: {
                    color: '#718096',
                },
                grid: {
                    color: 'rgba(226, 232, 240, 0.5)',
                }
            }
        }
    };

    return (
        <div className="min-h-screen p-6 font-sans bg-gradient-to-br from-blue-50 to-purple-50 sm:p-8 lg:p-10">
            <div className="max-w-4xl p-6 mx-auto bg-white border border-gray-100 shadow-xl rounded-2xl sm:p-8">
                <h1 className="flex items-center justify-center gap-3 mb-6 text-3xl font-extrabold text-gray-900 md:text-4xl sm:justify-start">
                    <InsertChartIcon style={{ fontSize: 48 }} className="text-indigo-600" />
                    Create Chart Manually
                </h1>

                {/* Custom Tabs */}
                <div className="flex mb-6 border-b border-gray-200">
                    <button
                        onClick={() => handleTabChange(0)}
                        className={`flex items-center px-6 py-3 text-lg font-medium transition-colors duration-200 ${tabValue === 0 ? 'text-indigo-700 border-b-2 border-indigo-700' : 'text-gray-600 hover:text-indigo-700'}`}
                    >
                        <DataObjectIcon className="mr-2" /> Data Input
                    </button>
                    <button
                        onClick={() => handleTabChange(1)}
                        disabled={!chartData}
                        className={`flex items-center px-6 py-3 text-lg font-medium transition-colors duration-200 ${tabValue === 1 && chartData ? 'text-indigo-700 border-b-2 border-indigo-700' : 'text-gray-400 cursor-not-allowed'}`}
                    >
                        <TableChartIcon className="mr-2" /> Chart View
                    </button>
                </div>

                {/* Data Input Tab Content */}
                {tabValue === 0 && (
                    <div className="p-6 border border-gray-200 shadow-inner bg-gray-50 rounded-xl">
                        <AlertMessage type="error" message={error} />

                        <h2 className="mb-6 text-2xl font-bold text-gray-800">Enter Your Data</h2>

                        {/* Chart Type Selector */}
                        <div className="mb-8">
                            <label htmlFor="chart-type-select" className="block mb-2 text-lg font-medium text-gray-700">Select Chart Type</label>
                            <div className="relative inline-block w-full max-w-xs">
                                <select
                                    id="chart-type-select"
                                    value={chartType}
                                    onChange={(e) => setChartType(e.target.value)}
                                    className="block w-full px-4 py-3 pr-8 text-base text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm appearance-none cursor-pointer hover:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                                >
                                    <option value="bar">Bar Chart</option>
                                    <option value="line">Line Chart</option>
                                    <option value="pie">Pie Chart</option>
                                </select>
                                <div className="absolute inset-y-0 right-0 flex items-center px-2 text-gray-700 pointer-events-none">
                                    <svg className="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                                </div>
                            </div>
                        </div>

                        {/* Option 1: Comma-Separated Input */}
                        <div className="pb-8 mb-8 border-b-2 border-gray-200 border-dashed">
                            <h3 className="mb-4 text-xl font-semibold text-gray-800">Option 1: Comma-Separated Values</h3>
                            <input
                                type="text"
                                placeholder="Labels (e.g., Apple, Orange, Banana)"
                                value={labelsInput}
                                onChange={(e) => setLabelsInput(e.target.value)}
                                className="w-full p-3 mb-4 text-gray-800 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                            />
                            <input
                                type="text"
                                placeholder="Data (e.g., 10, 25, 15)"
                                value={dataInput}
                                onChange={(e) => setDataInput(e.target.value)}
                                className="w-full p-3 mb-6 text-gray-800 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                            />
                            <button
                                onClick={generateChartFromString}
                                className="flex items-center justify-center w-full px-4 py-3 font-bold text-white transition-all duration-300 rounded-lg shadow-lg bg-gradient-to-r from-blue-600 to-purple-700 hover:from-blue-700 hover:to-purple-800 hover:shadow-xl"
                            >
                                <InsertChartIcon className="mr-2" /> Generate Chart (String Input)
                            </button>
                        </div>

                        <div className="relative flex items-center py-5 mb-8">
                            <div className="flex-grow border-t border-gray-300"></div>
                            <span className="flex-shrink mx-4 text-lg font-medium text-gray-500">OR</span>
                            <div className="flex-grow border-t border-gray-300"></div>
                        </div>

                        {/* Option 2: Table Input */}
                        <div className="mb-6">
                            <h3 className="mb-4 text-xl font-semibold text-gray-800">Option 2: Data Table Input</h3>
                            <div className="space-y-3">
                                {tableRows.map((row, index) => (
                                    <div key={index} className="flex flex-col items-center space-y-2 md:flex-row md:space-y-0 md:space-x-2">
                                        <input
                                            type="text"
                                            placeholder="Label"
                                            value={row.label}
                                            onChange={(e) => handleRowChange(index, 'label', e.target.value)}
                                            className="flex-grow w-full p-3 text-gray-800 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                        />
                                        <input
                                            type="number"
                                            placeholder="Value"
                                            value={row.value}
                                            onChange={(e) => handleRowChange(index, 'value', e.target.value)}
                                            className="w-full p-3 text-gray-800 border border-gray-300 rounded-md shadow-sm md:w-28 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                        />
                                        <button
                                            onClick={() => handleDeleteRow(index)}
                                            disabled={tableRows.length === 1}
                                            className={`p-2 rounded-full transition-colors duration-200 ${tableRows.length === 1 ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-red-100 text-red-600 hover:bg-red-200'}`}
                                            title="Delete row"
                                        >
                                            <DeleteIcon fontSize="small" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                            <div className="flex flex-col gap-4 mt-6 sm:flex-row">
                                <button
                                    onClick={handleAddRow}
                                    className="flex items-center justify-center flex-1 px-4 py-3 font-bold text-indigo-600 transition-all duration-300 bg-white border border-indigo-500 rounded-lg shadow-sm hover:bg-indigo-50"
                                >
                                    <AddIcon className="mr-2" /> Add Row
                                </button>
                                <button
                                    onClick={generateChartFromTable}
                                    className="flex items-center justify-center flex-1 px-4 py-3 font-bold text-white transition-all duration-300 rounded-lg shadow-lg bg-gradient-to-r from-blue-600 to-purple-700 hover:from-blue-700 hover:to-purple-800 hover:shadow-xl"
                                >
                                    <InsertChartIcon className="mr-2" /> Generate Chart (Table Input)
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Chart Tab Content */}
                {tabValue === 1 && (
                    <div className="p-6 bg-white border border-gray-100 shadow-xl rounded-xl">
                        <h2 className="mb-6 text-2xl font-bold text-gray-800">Your Generated Chart</h2>
                        {chartData ? (
                            <div className="flex items-center justify-center w-full h-96">
                                {chartType === 'bar' && <Bar data={chartData} options={chartOptions} />}
                                {chartType === 'line' && <Line data={chartData} options={chartOptions} />}
                                {chartType === 'pie' && <Pie data={chartData} options={chartOptions} />}
                            </div>
                        ) : (
                            <AlertMessage type="info" message="No chart data available. Please enter data in the 'Data Input' tab and generate a chart to see it here." />
                        )}
                    </div>
                )}
            </div>

            {/* Footer with MUI logo */}
            <div className="flex items-center justify-center py-4 mt-12 text-sm text-gray-500">
                <p className="mr-2">Powered by</p>
                <MuiLogo />
                <p className="ml-2">and React</p>
            </div>
            <footer className="w-full mt-10 text-sm text-center text-gray-500">
        &copy; {new Date().getFullYear()} Excel AI Insights. All rights reserved.
      </footer>
        </div>
    );
}

export default ManualChartPage;