const fs = require('fs');
const csv = require('csv-parser');
const XLSX = require('xlsx');
const path = require('path');

const parseCSVFile = (filePath) => {
  return new Promise((resolve, reject) => {
    const fileExtension = path.extname(filePath).toLowerCase();
    const results = [];

    if (fileExtension === '.csv') {
      fs.createReadStream(filePath)
        .pipe(csv({
          mapHeaders: ({ header }) => {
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
          }
        }))
        .on('data', (data) => {
          if (data.firstName && data.phone) {
            results.push({
              firstName: String(data.firstName || '').trim(),
              phone: String(data.phone || '').trim(),
              notes: String(data.notes || '').trim()
            });
          }
        })
        .on('end', () => {
          // Clean up uploaded file
          fs.unlinkSync(filePath);
          resolve(results);
        })
        .on('error', (error) => {
          // Clean up uploaded file
          fs.unlinkSync(filePath);
          reject(error);
        });
    } else if (fileExtension === '.xlsx' || fileExtension === '.xls') {
      try {
        const workbook = XLSX.readFile(filePath);
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json(worksheet);

        jsonData.forEach((row) => {
          const firstName = row['firstName'] || row['FirstName'] || row['first_name'] || row['Name'] || row['name'];
          const phone = row['phone'] || row['Phone'] || row['mobile'] || row['Mobile'] || row['number'] || row['Number'];
          const notes = row['notes'] || row['Notes'] || row['comments'] || row['Comments'] || '';

          if (firstName && phone) {
            results.push({
              firstName: String(firstName).trim(),
              phone: String(phone).trim(),
              notes: String(notes).trim()
            });
          }
        });

        // Clean up uploaded file
        fs.unlinkSync(filePath);
        resolve(results);
      } catch (error) {
        // Clean up uploaded file
        fs.unlinkSync(filePath);
        reject(error);
      }
    } else {
      // Clean up uploaded file
      fs.unlinkSync(filePath);
      reject(new Error('Unsupported file format'));
    }
  });
};

module.exports = {
  parseCSVFile
};