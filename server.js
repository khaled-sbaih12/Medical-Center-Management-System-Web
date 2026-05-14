* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #f4f7fb;
  color: #1f2937;
}

.header {
  background: #1e3a5f;
  color: white;
  padding: 24px 32px;
  display: flex;
  justify-content: space-between;
  gap: 16px;
  align-items: center;
}

.header h1 {
  margin: 0 0 6px;
  font-size: 28px;
}

.header p {
  margin: 0;
  color: #dbeafe;
}

.status {
  padding: 10px 14px;
  background: #0f172a;
  border-radius: 8px;
  min-width: 150px;
  text-align: center;
}

.layout {
  display: grid;
  grid-template-columns: repeat(2, minmax(280px, 1fr));
  gap: 18px;
  padding: 24px 32px;
  max-width: 1200px;
  margin: auto;
}

.card {
  background: white;
  border-radius: 14px;
  padding: 20px;
  box-shadow: 0 8px 18px rgba(15, 23, 42, 0.08);
  border: 1px solid #e5e7eb;
}

.card h2 {
  margin-top: 0;
  color: #1e3a5f;
}

.wide {
  grid-column: 1 / -1;
}

.grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.inline {
  display: flex;
  gap: 10px;
}

input,
select,
textarea {
  width: 100%;
  padding: 11px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 14px;
  margin-bottom: 10px;
}

textarea {
  min-height: 80px;
  resize: vertical;
}

button {
  background: #1e3a5f;
  color: white;
  border: none;
  padding: 11px 16px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: bold;
}

button:hover {
  background: #315a88;
}

.hint {
  font-size: 13px;
  color: #64748b;
}

.message {
  font-weight: bold;
  min-height: 20px;
}

.success {
  color: #15803d;
}

.error {
  color: #b91c1c;
}

.result {
  margin-top: 12px;
  background: #f8fafc;
  border-radius: 8px;
  padding: 12px;
  border: 1px solid #e2e8f0;
  max-height: 260px;
  overflow: auto;
}

.item {
  padding: 10px;
  border-bottom: 1px solid #e2e8f0;
}

.item:last-child {
  border-bottom: none;
}

@media (max-width: 800px) {
  .layout {
    grid-template-columns: 1fr;
    padding: 16px;
  }

  .header {
    flex-direction: column;
    align-items: flex-start;
  }

  .grid,
  .inline {
    grid-template-columns: 1fr;
    flex-direction: column;
  }
}
