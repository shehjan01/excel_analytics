const { GoogleGenerativeAI } = require('@google/generative-ai');
const xlsx = require('xlsx');
const fs = require('fs');
const path = require('path');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY, {
  apiVersion: 'v1'
});

const parseExcelFile = async (filePath) => {
    const absolutePath = path.resolve(filePath);

    if (!fs.existsSync(absolutePath)) {
        throw new Error(`File not found: ${absolutePath}`);
    }

    const workbook = xlsx.readFile(absolutePath, { cellDates: true });
    const worksheet = workbook.Sheets[workbook.SheetNames[0]];
    const jsonData = xlsx.utils.sheet_to_json(worksheet, { defval: null });

    if (!jsonData.length) {
        return { headers: [], rows: [] };
    }

    const headers = Object.keys(jsonData[0]);
    const rows = jsonData.map(row => {
        return headers.reduce((obj, header) => {
            obj[header] = row[header] !== undefined ? row[header] : null;
            return obj;
        }, {});
    });

    return {
        headers,
        rows,
        filePath: absolutePath
    };
};

const getAIAnalysis = async (excelData) => {
    try {
        if (!excelData?.rows?.length) {
            throw new Error('No data available for analysis');
        }

        const sampleSize = Math.min(30, excelData.rows.length);
        const sampleData = JSON.stringify(excelData.rows.slice(0, sampleSize), null, 2);

        const prompt = `
You are a data analyst. Based on the following spreadsheet data:
- Provide a 2-3 sentence summary
- List 3-5 key insights
- List 3-5 actionable recommendations
- Suggest chart types and data structure if applicable

Headers: ${JSON.stringify(excelData.headers)}
Sample Data (first ${sampleSize} rows):\n${sampleData}

Respond in this EXACT JSON format:
{
  "summary": "string",
  "insights": ["string1", "string2"],
  "recommendations": ["string1", "string2"],
  "chartData": {
    "type": "bar|pie|line",
    "labels": ["label1", "label2"],
    "datasets": [
      {
        "label": "Dataset 1",
        "data": [value1, value2]
      }
    ]
  }
}
        `;

        const model = genAI.getGenerativeModel({ 
            model: "gemini-1.5-flash-latest",
            generationConfig: {
                temperature: 0.7,
                maxOutputTokens: 2000
            }
        });

        const result = await model.generateContent(prompt);
        const response = result.response.text();

        // Clean response to ensure valid JSON
        const jsonStart = response.indexOf('{');
        const jsonEnd = response.lastIndexOf('}') + 1;
        const jsonString = response.slice(jsonStart, jsonEnd);

        return JSON.parse(jsonString);
    } catch (error) {
        console.error('Gemini AI Analysis Failed:', error);
        // Return default analysis if API fails
        return {
            summary: "Analysis incomplete due to technical limitations",
            insights: ["Could not generate insights"],
            recommendations: ["Please try again later"],
            chartData: null
        };
    }
};

module.exports = {
    parseExcelFile,
    getAIAnalysis
};