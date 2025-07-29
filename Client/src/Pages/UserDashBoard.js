// client/src/pages/UserDashBoard.js
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUserFiles, clearExcelError } from '../Features/Excel/ExcelSlice';
import { Link } from 'react-router-dom';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import InsertChartIcon from '@mui/icons-material/InsertChart';
import FilePresentIcon from '@mui/icons-material/FilePresent';
import HourglassEmptyIcon from '@mui/icons-material/HourglassEmpty';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AnalyticsIcon from '@mui/icons-material/Analytics';
import FolderOpenIcon from '@mui/icons-material/FolderOpen';
import LoadingSpinner from '../Components/LoadingSpinner';
import AlertMessage from '../Components/AlertMessage';

function UserDashboardPage() {
    const dispatch = useDispatch();
    const { userFiles, isLoading, error, uploadMessage } = useSelector((state) => state.excel);
    const { user } = useSelector((state) => state.auth);

    useEffect(() => {
        dispatch(fetchUserFiles());
        return () => {
            dispatch(clearExcelError());
        };
    }, [dispatch]);

    useEffect(() => {
        if (uploadMessage && !error) {
            dispatch(fetchUserFiles());
        }
    }, [uploadMessage, error, dispatch]);

    const analyzedFiles = userFiles.filter(file => file.status === 'analyzed').length;
    const processingFiles = userFiles.filter(file => file.status === 'processing').length;

    return (
        <div className="min-h-screen px-6 py-10 bg-gradient-to-tr from-[#e0f2fe] to-[#fdf4ff] overflow-x-hidden">
            <header className="relative mx-auto mb-12 max-w-7xl">
                <h1 className="mb-2 text-4xl font-bold text-gray-900 md:text-5xl">
                    Welcome, <span className="text-indigo-600">{user.userName}</span>
                </h1>
                <p className="text-lg text-gray-500">Here’s your analytics dashboard</p>
                <div className="absolute top-0 right-0 hidden w-40 h-40 bg-blue-200 rounded-full blur-3xl opacity-30 animate-float md:block"></div>
            </header>

            <section className="grid grid-cols-1 gap-6 mx-auto mb-12 sm:grid-cols-2 max-w-7xl">
                {[{
                    title: 'Analyzed Files',
                    count: analyzedFiles,
                    icon: <AnalyticsIcon className="text-blue-600" />,
                    bg: 'bg-blue-100/40'
                }, {
                    title: 'Processing Files',
                    count: processingFiles,
                    icon: <HourglassEmptyIcon className="text-purple-600" />,
                    bg: 'bg-purple-100/40'
                }].map((card, index) => (
                    <div key={index} className={`flex items-center justify-between p-6 rounded-2xl shadow-xl backdrop-blur-md border border-white/30 ${card.bg}`}>
                        <div>
                            <p className="text-gray-500">{card.title}</p>
                            <h2 className="text-3xl font-bold text-gray-800">{card.count}</h2>
                        </div>
                        <div className="p-4 rounded-xl bg-white/80">
                            {card.icon}
                        </div>
                    </div>
                ))}
            </section>

            <section className="grid grid-cols-1 gap-6 mx-auto mb-12 md:grid-cols-2 max-w-7xl">
                {[{
                    to: '/upload',
                    title: 'Upload Excel File',
                    desc: 'Import your Excel to start data analysis',
                    icon: <UploadFileIcon className="text-4xl text-blue-500" />,
                    bg: 'from-blue-100 to-blue-50',
                    btn: 'Get Started',
                    textColor: 'text-blue-700'
                }, {
                    to: '/manual-chart',
                    title: 'Custom Chart Builder',
                    desc: 'Build charts without uploading files',
                    icon: <InsertChartIcon className="text-4xl text-purple-500" />,
                    bg: 'from-purple-100 to-purple-50',
                    btn: 'Create Now',
                    textColor: 'text-purple-700'
                }].map((item, i) => (
                    <Link
                        key={i}
                        to={item.to}
                        className={`p-8 rounded-3xl bg-gradient-to-tr ${item.bg} shadow-md hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300`}
                    >
                        <div className="mb-6">
                            <div className="p-4 shadow w-fit bg-white/70 rounded-xl">{item.icon}</div>
                        </div>
                        <h3 className={`text-2xl font-bold ${item.textColor}`}>{item.title}</h3>
                        <p className="mb-4 text-gray-600">{item.desc}</p>
                        <span className="inline-block px-4 py-2 text-sm font-medium text-white rounded-lg shadow bg-gradient-to-r from-indigo-500 to-blue-500 hover:opacity-90">
                            {item.btn}
                        </span>
                    </Link>
                ))}
            </section>

            <section className="mx-auto border shadow-xl max-w-7xl bg-white/90 border-white/30 rounded-2xl backdrop-blur-md">
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200/40">
                    <h2 className="flex items-center gap-2 text-xl font-semibold text-gray-800">
                        <FolderOpenIcon className="text-blue-500" />
                        Your Files <span className="px-3 py-1 text-sm text-blue-800 bg-blue-100 rounded-full">{userFiles.length}</span>
                    </h2>
                </div>

                {error && <div className="p-6"><AlertMessage type="error" message={error} /></div>}

                {isLoading ? (
                    <div className="flex justify-center py-12"><LoadingSpinner size="large" /></div>
                ) : userFiles.length === 0 ? (
                    <div className="p-12 text-center">
                        <div className="p-6 mx-auto mb-4 bg-blue-100 rounded-full w-fit">
                            <FilePresentIcon className="text-5xl text-blue-400" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-800">No files yet</h3>
                        <p className="mb-4 text-gray-500">Upload your first Excel file to unlock analytics</p>
                        <Link
                            to="/upload"
                            className="px-6 py-3 text-white rounded-lg shadow bg-gradient-to-r from-blue-600 to-indigo-500 hover:shadow-lg"
                        >
                            <UploadFileIcon className="mr-2" /> Upload Now
                        </Link>
                    </div>
                ) : (
                    <div className="divide-y divide-gray-200/30">
                        {userFiles.map(file => (
                            <div key={file._id} className="flex flex-col items-center justify-between p-6 transition md:flex-row hover:bg-gray-50/60">
                                <div className="flex items-center w-full gap-4">
                                    <div className={`p-3 rounded-xl ${
                                        file.status === 'analyzed' ? 'bg-green-100 text-green-600' :
                                            file.status === 'processing' ? 'bg-blue-100 text-blue-600' :
                                                'bg-red-100 text-red-600'
                                    }`}>
                                        {file.status === 'analyzed' ? <CheckCircleIcon /> :
                                            file.status === 'processing' ? <HourglassEmptyIcon /> :
                                                <ErrorOutlineIcon />}
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-800">{file.fileName}</h4>
                                        <div className="flex flex-wrap gap-4 mt-1 text-sm text-gray-500">
                                            <span>Uploaded: {new Date(file.uploadDate).toLocaleDateString()}</span>
                                            <span>Size: {(file.fileSize / (1024 * 1024)).toFixed(2)} MB</span>
                                            <span>Status: <span className={`font-medium ${
                                                file.status === 'analyzed' ? 'text-green-600' :
                                                    file.status === 'processing' ? 'text-blue-600' :
                                                        'text-red-600'
                                            }`}>{file.status}</span></span>
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-4 md:mt-0">
                                    {file.status === 'analyzed' ? (
                                        <Link
                                            to={`/analytics/${file._id}`}
                                            className="px-5 py-2 font-medium text-white rounded-lg bg-gradient-to-r from-green-600 to-green-500 hover:shadow-lg"
                                        >
                                            <InsertChartIcon className="mr-1" /> View Analytics
                                        </Link>
                                    ) : (
                                        <button
                                            disabled
                                            className={`px-5 py-2 rounded-lg font-medium ${
                                                file.status === 'processing' ? 'bg-blue-100 text-blue-600' :
                                                    'bg-red-100 text-red-600'
                                            }`}
                                        >
                                            {file.status === 'processing' ? (
                                                <>
                                                    <HourglassEmptyIcon className="mr-1 animate-pulse" />
                                                    Processing
                                                </>
                                            ) : (
                                                <>
                                                    <ErrorOutlineIcon className="mr-1" />
                                                    Failed
                                                </>
                                            )}
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            <style jsx global>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-20px); }
                }
                .animate-float {
                    animation: float 8s ease-in-out infinite;
                }
            `}</style>
            <footer className="w-full mt-10 text-sm text-center text-gray-500">
                &copy; {new Date().getFullYear()} Excel AI Insights. All rights reserved.
            </footer>
        </div>
    );
}

export default UserDashboardPage;