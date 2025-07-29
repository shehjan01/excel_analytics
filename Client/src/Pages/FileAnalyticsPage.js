import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchFileAnalytics, clearExcelError } from '../Features/Excel/ExcelSlice';

// MUI Icons - These are purely visual components
import InsightsIcon from '@mui/icons-material/Insights';
import RecommendIcon from '@mui/icons-material/Recommend';
import SummaryIcon from '@mui/icons-material/Summarize';
import DataObjectIcon from '@mui/icons-material/DataObject';
import BarChartIcon from '@mui/icons-material/BarChart';

import { Line, Bar, Pie } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend } from 'chart.js';

// Register necessary Chart.js components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend);

// Simple AlertMessage component (assuming it's already using basic React/Tailwind)
const AlertMessage = ({ type, message }) => {
    let bgColor, textColor;
    switch (type) {
        case 'error':
            bgColor = 'bg-red-100';
            textColor = 'text-red-700';
            break;
        case 'info':
            bgColor = 'bg-blue-100';
            textColor = 'text-blue-700';
            break;
        case 'success':
            bgColor = 'bg-green-100';
            textColor = 'text-green-700';
            break;
        default:
            bgColor = 'bg-gray-100';
            textColor = 'text-gray-700';
    }
    return (
        <div className={`p-4 rounded-lg ${bgColor} ${textColor} text-center font-medium shadow-sm`}>
            {message}
        </div>
    );
};

// Simple MUI Logo component (assuming it's a basic SVG render)
const MuiLogo = () => (
    <svg className="w-6 h-6 text-blue-600" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
    </svg>
);


function FileAnalyticsPage() {
    const { fileId } = useParams();
    const dispatch = useDispatch();
    const { currentReport, isLoading, error } = useSelector((state) => state.excel);
    const [chartData, setChartData] = useState(null);
    const [chartType, setChartType] = useState('bar');

    useEffect(() => {
        dispatch(fetchFileAnalytics(fileId));
        return () => {
            dispatch(clearExcelError());
        };
    }, [dispatch, fileId]);

    useEffect(() => {
        if (currentReport && currentReport.chartData) {
            setChartData(currentReport.chartData);
            setChartType(currentReport.chartData.type || 'bar');
        } else {
            setChartData(null);
        }
    }, [currentReport]);

    // Options for Chart.js charts remain the same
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
                    color: '#4A5568', // text-gray-700
                }
            },
            title: {
                display: true,
                text: chartData?.title || 'Data Visualization',
                font: {
                    size: 18,
                    weight: 'bold',
                },
                color: '#2D3748', // text-gray-800
            },
            tooltip: {
                backgroundColor: 'rgba(30, 58, 138, 0.9)', // Darker blue for tooltip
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
                    color: '#718096', // text-gray-600
                },
                grid: {
                    color: 'rgba(226, 232, 240, 0.5)', // gray-200 with transparency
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

    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-gray-50 sm:p-8">
                <div className="w-11/12 h-24 mb-8 bg-gray-200 rounded-lg md:w-4/5 animate-pulse"></div>
                <div className="w-11/12 h-48 mb-6 bg-gray-200 rounded-lg md:w-4/5 animate-pulse"></div>
                <div className="w-11/12 h-64 mb-6 bg-gray-200 rounded-lg md:w-4/5 animate-pulse"></div>
                <div className="w-11/12 h-56 bg-gray-200 rounded-lg md:w-4/5 animate-pulse"></div>
                <p className="mt-8 text-lg font-medium text-gray-600 animate-pulse">
                    Crunching numbers and generating insights...
                </p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex items-center justify-center min-h-screen p-6 bg-gray-50">
                <AlertMessage type="error" message={error} />
            </div>
        );
    }

    if (!currentReport) {
        return (
            <div className="flex items-center justify-center min-h-screen p-6 bg-gray-50">
                <AlertMessage type="info" message="No analytics report found for this file, or it's still being processed. Please refresh or check your dashboard later." />
            </div>
        );
    }

    const { reportContent, summary, insights, recommendations, fileId: fileInfo } = currentReport;

    return (
        <div className="min-h-screen p-6 font-sans bg-gradient-to-br from-blue-50 to-purple-50 sm:p-8 lg:p-10">
            {/* Header with File Name */}
            <div className="p-6 mb-8 bg-white border border-gray-100 shadow-xl sm:p-8 lg:p-10 rounded-2xl">
                <h1 className="flex flex-col flex-wrap items-center justify-center gap-3 text-3xl font-extrabold text-gray-900 md:text-4xl sm:flex-row sm:justify-start">
                    <BarChartIcon style={{ fontSize: 48 }} className="text-indigo-600" />
                    Detailed Analytics Report
                </h1>
                <h2 className="mt-2 text-xl font-semibold text-center text-gray-700 md:text-2xl sm:text-left">
                    for: <span className="font-extrabold text-purple-700">{fileInfo?.fileName || 'Unnamed File'}</span>
                </h2>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                {/* Summary Section */}
                <div className="p-6 bg-white shadow-md rounded-xl lg:col-span-1 h-fit">
                    <div className="flex items-center mb-4">
                        <SummaryIcon sx={{ mr: 1.5, fontSize: 36 }} className="text-[#3f51b5]" /> {/* Primary color */}
                        <h3 className="text-xl font-bold text-gray-800">Executive Summary</h3>
                    </div>
                    <div className="mb-4 border-b border-gray-200"></div>
                    <p className="leading-relaxed text-justify text-gray-700">
                        {summary || 'No comprehensive summary was generated for this report. The AI may require more context or data points to provide a concise overview.'}
                    </p>
                </div>

                <div className="space-y-8 lg:col-span-2">
                    {/* Key Insights Section */}
                    {insights && insights.length > 0 && (
                        <div className="p-6 bg-white shadow-md rounded-xl">
                            <div className="flex items-center mb-4">
                                <InsightsIcon sx={{ mr: 1.5, fontSize: 36 }} className="text-[#ff9800]" /> {/* Secondary color */}
                                <h3 className="text-xl font-bold text-gray-800">Key Insights</h3>
                            </div>
                            <div className="mb-4 border-b border-gray-200"></div>
                            <ul className="space-y-3 list-none">
                                {insights.map((insight, index) => (
                                    <li key={index} className="flex items-start leading-relaxed text-gray-700">
                                        <span className="inline-flex items-center justify-center h-7 w-7 rounded-full bg-[#e8eaf6] text-[#3f51b5] font-bold text-sm flex-shrink-0 mr-3 mt-0.5">
                                            {index + 1}
                                        </span>
                                        {insight}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* Recommendations Section */}
                    {recommendations && recommendations.length > 0 && (
                        <div className="p-6 bg-white shadow-md rounded-xl">
                            <div className="flex items-center mb-4">
                                <RecommendIcon sx={{ mr: 1.5, fontSize: 36 }} className="text-[#4caf50]" /> {/* Success color */}
                                <h3 className="text-xl font-bold text-gray-800">Actionable Recommendations</h3>
                            </div>
                            <div className="mb-4 border-b border-gray-200"></div>
                            <ul className="space-y-3 list-none">
                                {recommendations.map((rec, index) => (
                                    <li key={index} className="flex items-start leading-relaxed text-gray-700">
                                        <span className="inline-flex items-center justify-center h-7 w-7 rounded-full bg-[#e8f5e9] text-[#4caf50] font-bold text-sm flex-shrink-0 mr-3 mt-0.5">
                                            {index + 1}
                                        </span>
                                        {rec}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            </div>

            <div className="my-10 border-b border-gray-200"></div>

            {/* Chart Visualization Section */}
            <div className="p-6 mb-8 bg-white border border-gray-100 shadow-xl sm:p-8 rounded-2xl">
                <div className="flex flex-col items-center justify-between mb-6 sm:flex-row">
                    <div className="flex items-center mb-4 sm:mb-0">
                        <BarChartIcon sx={{ mr: 1.5, fontSize: 36 }} className="text-[#2196f3]" /> {/* Info color */}
                        <h3 className="text-xl font-bold text-gray-800">Data Visualization</h3>
                    </div>
                    <div className="relative inline-block w-full sm:w-auto">
                        <label htmlFor="chart-type-select" className="sr-only">Chart Type</label>
                        <select
                            id="chart-type-select"
                            value={chartType}
                            onChange={(e) => setChartType(e.target.value)}
                            className="block w-full px-4 py-2 pr-8 text-sm text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm appearance-none cursor-pointer hover:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent sm:text-base"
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
                {chartData ? (
                    <div className="w-full h-96 sm:h-[450px] flex items-center justify-center">
                        {chartType === 'bar' && <Bar data={chartData} options={chartOptions} />}
                        {chartType === 'line' && <Line data={chartData} options={chartOptions} />}
                        {chartType === 'pie' && <Pie data={chartData} options={chartOptions} />}
                    </div>
                ) : (
                    <AlertMessage type="info" message="No structured data found for charting in this report, or the AI did not provide it in a parseable format. Consider uploading files with more numerical data." />
                )}
            </div>

            {/* Raw AI Analysis Content Section */}
            <div className="p-6 bg-white border border-gray-100 shadow-xl sm:p-8 rounded-2xl">
                <div className="flex items-center mb-4">
                    <DataObjectIcon sx={{ mr: 1.5, fontSize: 36 }} className="text-[#607d8b]" /> {/* Blue Grey */}
                    <h3 className="text-xl font-bold text-gray-800">Raw AI Analysis Content</h3>
                </div>
                <div className="mb-4 border-b border-gray-200"></div>
                <pre className="p-5 overflow-auto font-mono text-sm leading-relaxed text-gray-800 whitespace-pre-wrap border border-gray-200 rounded-lg bg-gray-50 max-h-80">
                    {typeof reportContent === 'string' ? reportContent : JSON.stringify(reportContent, null, 2)}
                </pre>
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

export default FileAnalyticsPage;