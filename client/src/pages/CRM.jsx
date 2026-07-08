import { useState, useCallback } from 'react';
import Papa from 'papaparse';
import axios from 'axios';
import { FiUploadCloud, FiCheckCircle, FiAlertTriangle, FiFileText } from 'react-icons/fi';

const API_URL = 'http://localhost:4000/api/csv-import';

function CRM() {
  const [file, setFile] = useState(null);
  const [previewRows, setPreviewRows] = useState([]);
  const [previewHeaders, setPreviewHeaders] = useState([]);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const parseFile = useCallback((selectedFile) => {
    if (!selectedFile) return;
    Papa.parse(selectedFile, {
      header: true,
      skipEmptyLines: true,
      preview: 10,
      complete: ({ data, meta, errors }) => {
        if (errors.length > 0) {
          setError('Unable to parse CSV file. Please check the format.');
          return;
        }
        setPreviewHeaders(meta.fields || []);
        setPreviewRows(data.slice(0, 10));
        setError('');
      },
      error: () => {
        setError('Unable to parse CSV file. Please select a valid CSV.');
      },
    });
  }, []);

  const handleFileSelect = (selectedFile) => {
    setFile(selectedFile);
    setResult(null);
    parseFile(selectedFile);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    const droppedFiles = event.dataTransfer.files;
    if (droppedFiles.length) {
      handleFileSelect(droppedFiles[0]);
    }
  };

  const handleUploadClick = async () => {
    if (!file) {
      setError('Please select or drop a CSV file first.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('file', file);
      const response = await axios.post(API_URL, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setResult(response.data);
    } catch (uploadError) {
      console.error(uploadError);
      setError('Upload failed. Please make sure the backend is running on port 4000.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-soft">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-white">CRM Import</h1>
            <p className="mt-2 text-slate-400">Upload any valid CSV file and extract leads automatically into GrowEasy CRM format.</p>
          </div>
          <button
            type="button"
            onClick={handleUploadClick}
            disabled={loading || !file}
            className="inline-flex items-center gap-2 rounded-3xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Processing...' : 'Confirm Import'}
          </button>
        </div>
      </div>

      <div
        className="rounded-3xl border border-dashed border-slate-700 bg-slate-950 p-8 text-center text-slate-400 hover:border-slate-500"
        onDrop={handleDrop}
        onDragOver={(event) => event.preventDefault()}
      >
        <FiUploadCloud className="mx-auto mb-4 h-12 w-12 text-emerald-400" />
        <p className="text-lg font-semibold text-white">Drag & drop your CSV file here</p>
        <p className="mt-2 text-sm">or select a file using the button below.</p>
        <label className="mt-4 inline-flex cursor-pointer items-center justify-center rounded-full border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-medium text-white transition hover:border-slate-500">
          Choose CSV
          <input
            type="file"
            accept=".csv,text/csv"
            className="hidden"
            onChange={(event) => {
              if (event.target.files?.[0]) handleFileSelect(event.target.files[0]);
            }}
          />
        </label>
        {file && <p className="mt-3 text-sm text-slate-300">Selected file: {file.name}</p>}
      </div>

      {error && (
        <div className="rounded-3xl border border-rose-600 bg-rose-950/80 p-4 text-rose-200">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <FiAlertTriangle />
            Error
          </div>
          <p className="mt-2 text-sm text-rose-200">{error}</p>
        </div>
      )}

      {previewRows.length > 0 && (
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-soft">
          <div className="mb-4 flex items-center gap-3 text-slate-300">
            <FiFileText className="h-5 w-5" />
            <h2 className="text-lg font-semibold text-white">CSV Preview</h2>
          </div>
          <div className="overflow-x-auto rounded-3xl border border-slate-800 bg-slate-950 p-3">
            <table className="min-w-full table-auto border-collapse text-left text-sm">
              <thead className="sticky top-0 bg-slate-950 text-slate-400">
                <tr>
                  {previewHeaders.map((header) => (
                    <th key={header} className="border-b border-slate-800 px-4 py-3 font-medium">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {previewRows.map((row, rowIndex) => (
                  <tr key={rowIndex} className="even:bg-slate-950/70">
                    {previewHeaders.map((header) => (
                      <td key={`${rowIndex}-${header}`} className="border-b border-slate-800 px-4 py-3 text-slate-300">
                        {row[header] || '—'}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {result && (
        <div className="space-y-4">
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-soft">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Import Result</p>
                <h2 className="mt-2 text-2xl font-semibold text-white">Parsed CRM Records</h2>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-3xl bg-slate-950 p-4 text-sm">
                  <div className="text-slate-400">Total rows</div>
                  <div className="mt-2 text-xl font-semibold text-white">{result.total}</div>
                </div>
                <div className="rounded-3xl bg-slate-950 p-4 text-sm">
                  <div className="text-slate-400">Imported</div>
                  <div className="mt-2 text-xl font-semibold text-emerald-400">{result.imported.length}</div>
                </div>
                <div className="rounded-3xl bg-slate-950 p-4 text-sm">
                  <div className="text-slate-400">Skipped</div>
                  <div className="mt-2 text-xl font-semibold text-rose-400">{result.skipped}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-6 xl:grid-cols-[1fr_320px]">
            <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-soft">
              <h3 className="text-lg font-semibold text-white">Imported Records</h3>
              <div className="mt-4 overflow-x-auto rounded-3xl border border-slate-800 bg-slate-950 p-3">
                <table className="min-w-full text-left text-sm text-slate-300">
                  <thead className="border-b border-slate-800 text-slate-400">
                    <tr>
                      <th className="px-3 py-3">Name</th>
                      <th className="px-3 py-3">Email</th>
                      <th className="px-3 py-3">Phone</th>
                      <th className="px-3 py-3">Company</th>
                      <th className="px-3 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.imported.slice(0, 6).map((record, index) => (
                      <tr key={index} className="border-b border-slate-800 even:bg-slate-950/70">
                        <td className="px-3 py-3 text-slate-200">{record.name || '—'}</td>
                        <td className="px-3 py-3">{record.email || '—'}</td>
                        <td className="px-3 py-3">{record.mobile_without_country_code || '—'}</td>
                        <td className="px-3 py-3">{record.company || '—'}</td>
                        <td className="px-3 py-3">{record.crm_status || '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-soft">
              <div className="flex items-center gap-3 text-white">
                <FiCheckCircle className="h-5 w-5 text-emerald-400" />
                <h3 className="text-lg font-semibold">Skipped Records</h3>
              </div>
              <p className="mt-3 text-slate-400">Rows without an email or phone were skipped automatically.</p>
              <div className="mt-4 space-y-2 text-sm text-slate-300">
                {result.skippedRecords.length === 0 ? (
                  <p className="text-slate-500">No records were skipped.</p>
                ) : (
                  result.skippedRecords.slice(0, 4).map((record) => (
                    <div key={record.row} className="rounded-2xl bg-slate-950 p-3">
                      <div className="font-medium text-slate-200">Row {record.row}</div>
                      <div className="mt-1 text-slate-400">Missing required contact details.</div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CRM;
