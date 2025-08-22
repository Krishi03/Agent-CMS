import React, { useState, useCallback } from 'react';
import { Upload as UploadIcon, FileText, AlertCircle, CheckCircle } from 'lucide-react';
import { parseCSVFile, validateFileType } from '../utils/csvParser';
import { taskService } from '../services/taskService';

export const Upload = () => {
  const [file, setFile] = useState(null);
  const [csvData, setCsvData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [preview, setPreview] = useState(false);

  const handleFileSelect = useCallback((selectedFile) => {
    setError('');
    setSuccess('');
    setCsvData([]);
    setPreview(false);

    if (!validateFileType(selectedFile)) {
      setError('Invalid file type. Please upload a CSV, XLS, or XLSX file.');
      return;
    }

    setFile(selectedFile);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      handleFileSelect(droppedFile);
    }
  }, [handleFileSelect]);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
  }, []);

  const parseFile = async () => {
    if (!file) return;

    setLoading(true);
    setError('');

    try {
      const data = await parseCSVFile(file);
      setCsvData(data);
      setPreview(true);
      setSuccess(`Successfully parsed ${data.length} records from ${file.name}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to parse CSV file');
    } finally {
      setLoading(false);
    }
  };

  const distributeAndUpload = async () => {
    if (csvData.length === 0) return;

    setUploading(true);
    setError('');
    setSuccess('');

    try {
      const response = await taskService.distributeTasksFromCSV(csvData);
      if (response.success) {
        setSuccess(response.message);
        setFile(null);
        setCsvData([]);
        setPreview(false);
      } else {
        setError(response.message);
      }
    } catch (err) {
      setError('Failed to distribute tasks');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Upload CSV Lists</h1>
        <p className="text-gray-600">Upload a CSV file to distribute tasks among agents.</p>
      </div>

      {error && (
        <div className="flex items-center space-x-2 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">
          <AlertCircle size={20} />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="flex items-center space-x-2 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-md">
          <CheckCircle size={20} />
          <span>{success}</span>
        </div>
      )}

      {/* File Upload Area */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6">
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors cursor-pointer"
          >
            <UploadIcon size={48} className="mx-auto text-gray-400 mb-4" />
            
            {file ? (
              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-900">{file.name}</p>
                <p className="text-xs text-gray-500">Size: {(file.size / 1024).toFixed(2)} KB</p>
              </div>
            ) : (
              <div className="space-y-2">
                <p className="text-lg font-medium text-gray-900">Drop your CSV file here</p>
                <p className="text-sm text-gray-500">or click to browse files</p>
              </div>
            )}

            <input
              type="file"
              accept=".csv,.xlsx,.xls"
              onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
          </div>

          <div className="mt-4 text-center">
            <p className="text-xs text-gray-500">
              Supported formats: CSV, XLS, XLSX. Required columns: firstName, phone. Optional: notes
            </p>
          </div>

          {file && !preview && (
            <div className="mt-4 flex justify-center">
              <button
                onClick={parseFile}
                disabled={loading}
                className={`px-6 py-2 border border-transparent text-sm font-medium rounded-md text-white transition-colors ${
                  loading
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500'
                }`}
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2 inline-block"></div>
                    Parsing...
                  </>
                ) : (
                  'Parse File'
                )}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Preview Data */}
      {preview && csvData.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Preview Data</h2>
            <p className="text-sm text-gray-500">
              Found {csvData.length} records. These will be distributed equally among available agents.
            </p>
          </div>
          
          <div className="p-6">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      First Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Phone
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Notes
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {csvData.slice(0, 10).map((row, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {row.firstName}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {row.phone}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {row.notes || '-'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {csvData.length > 10 && (
              <p className="text-sm text-gray-500 mt-4 text-center">
                Showing first 10 records of {csvData.length} total
              </p>
            )}

            <div className="mt-6 flex justify-end space-x-3">
              <button
                onClick={() => {
                  setFile(null);
                  setCsvData([]);
                  setPreview(false);
                  setError('');
                  setSuccess('');
                }}
                className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={distributeAndUpload}
                disabled={uploading}
                className={`px-6 py-2 border border-transparent text-sm font-medium rounded-md text-white transition-colors ${
                  uploading
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500'
                }`}
              >
                {uploading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2 inline-block"></div>
                    Distributing...
                  </>
                ) : (
                  'Distribute & Upload'
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Instructions */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <div className="flex items-start space-x-3">
          <FileText className="text-blue-600 mt-1" size={20} />
          <div>
            <h3 className="text-sm font-medium text-blue-900 mb-2">CSV Format Instructions</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• <strong>firstName</strong> (required): Contact's first name</li>
              <li>• <strong>phone</strong> (required): Contact's phone number</li>
              <li>• <strong>notes</strong> (optional): Additional notes about the contact</li>
              <li>• Tasks will be distributed equally among the first 5 agents</li>
              <li>• If tasks don't divide evenly, remaining tasks are assigned sequentially</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};