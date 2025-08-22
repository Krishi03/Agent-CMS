import Papa from 'papaparse';

export const parseCSVFile = (file) => {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      transformHeader: (header) => {
        // Transform headers to match our expected format
        const normalizedHeader = header.toLowerCase().trim();
        if (normalizedHeader.includes('firstname') || normalizedHeader.includes('first_name') || normalizedHeader.includes('name')) {
          return 'firstName';
        }
        if (normalizedHeader.includes('phone') || normalizedHeader.includes('mobile') || normalizedHeader.includes('number')) {
          return 'phone';
        }
        if (normalizedHeader.includes('notes') || normalizedHeader.includes('note') || normalizedHeader.includes('comments')) {
          return 'notes';
        }
        return header;
      },
      complete: (results) => {
        if (results.errors.length > 0) {
          reject(new Error('CSV parsing failed: ' + results.errors[0].message));
          return;
        }

        const data = results.data;
        const validRows = [];

        data.forEach((row, index) => {
          if (row.firstName && row.phone) {
            validRows.push({
              firstName: String(row.firstName || '').trim(),
              phone: String(row.phone || '').trim(),
              notes: String(row.notes || '').trim()
            });
          }
        });

        if (validRows.length === 0) {
          reject(new Error('No valid rows found in CSV file. Make sure your CSV has firstName and phone columns.'));
          return;
        }

        resolve(validRows);
      },
      error: (error) => {
        reject(new Error('Failed to parse CSV file: ' + error.message));
      }
    });
  });
};

export const validateFileType = (file) => {
  const allowedTypes = ['text/csv', 'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'];
  const allowedExtensions = ['.csv', '.xlsx', '.xls'];
  
  const hasValidType = allowedTypes.includes(file.type);
  const hasValidExtension = allowedExtensions.some(ext => file.name.toLowerCase().endsWith(ext));
  
  return hasValidType || hasValidExtension;
};