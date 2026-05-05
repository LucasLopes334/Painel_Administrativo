/*!*****************************************************************************************************************************************************************************************************************************************************************!*\
  !*** css ./node_modules/next/dist/build/webpack/loaders/css-loader/src/index.js??ruleSet[1].rules[14].oneOf[12].use[2]!./node_modules/next/dist/build/webpack/loaders/postcss-loader/src/index.js??ruleSet[1].rules[14].oneOf[12].use[3]!./src/app/globals.css ***!
  \*****************************************************************************************************************************************************************************************************************************************************************/
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  background-color: #f3f4f6;
  color: #111827;
}

.card {
  background: white;
  border-radius: 0.5rem;
  box-shadow: 0 1px 2px rgba(0,0,0,0.05);
  padding: 1.5rem;
}

.btn-primary {
  background-color: #1f2937;
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 0.375rem;
  border: none;
  cursor: pointer;
  font-weight: 500;
}

.btn-primary:hover {
  background-color: #111827;
}

.btn-secondary {
  background-color: #e5e7eb;
  color: #1f2937;
  padding: 0.5rem 1rem;
  border-radius: 0.375rem;
  border: none;
  cursor: pointer;
}

.input {
  width: 100%;
  padding: 0.5rem 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 0.375rem;
  outline: none;
  font-size: 0.875rem;
  background: white;
}

.input:focus {
  border-color: #1f2937;
  box-shadow: 0 0 0 2px rgba(31,41,55,0.1);
}

.table {
  width: 100%;
  border-collapse: collapse;
  background: white;
  border-radius: 0.5rem;
  overflow: hidden;
}

.table th {
  text-align: left;
  padding: 0.75rem 1rem;
  background: #f9fafb;
  font-weight: 600;
  color: #374151;
  border-bottom: 1px solid #e5e7eb;
}

.table td {
  padding: 0.75rem 1rem;
  border-bottom: 1px solid #f3f4f6;
  color: #4b5563;
}

.table tr:hover td {
  background: #fafcff;
}

.badge-success {
  background: #e6f7e6;
  color: #2e7d32;
  padding: 0.25rem 0.5rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  display: inline-block;
}

.badge-warning {
  background: #fff3e0;
  color: #ed6c02;
  padding: 0.25rem 0.5rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  display: inline-block;
}

.badge-danger {
  background: #fee2e2;
  color: #dc2626;
  padding: 0.25rem 0.5rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  display: inline-block;
}

.badge-neutral {
  background: #f3f4f6;
  color: #374151;
  padding: 0.25rem 0.5rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  display: inline-block;
}

.grid-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-gap: 1rem;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.flex-between {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.flex-gap {
  display: flex;
  gap: 1rem;
}

.mb-2 {
  margin-bottom: 0.5rem;
}

.mb-4 {
  margin-bottom: 1rem;
}

.mb-6 {
  margin-bottom: 1.5rem;
}

.p-4 {
  padding: 1rem;
}

.p-6 {
  padding: 1.5rem;
}

.text-bold {
  font-weight: bold;
}

.text-center {
  text-align: center;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* ========================================
   DESIGN RESPONSIVO - MOBILE FIRST
   ======================================== */

/* Tablets (768px - 1023px) */
@media (max-width: 768px) {
  .grid-stats {
    grid-template-columns: repeat(2, 1fr) !important;
    gap: 0.75rem !important;
  }

  .flex-between {
    flex-direction: column;
    align-items: flex-start !important;
    gap: 0.75rem;
  }

  .flex-gap {
    flex-direction: column;
    gap: 0.5rem !important;
  }

  .card {
    padding: 1rem !important;
  }

  .table th,
  .table td {
    padding: 0.5rem 0.75rem !important;
    font-size: 0.75rem !important;
  }

  .btn-primary, .btn-secondary {
    padding: 0.4rem 0.8rem !important;
    font-size: 0.8rem !important;
  }

  .input {
    padding: 0.4rem 0.6rem !important;
    font-size: 0.8rem !important;
  }
}

/* Celular (até 480px) */
@media (max-width: 480px) {
  .sidebar-desktop {
    display: none !important;
  }

  .sidebar-mobile {
    display: block !important;
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    background: white;
    border-top: 1px solid #e5e7eb;
    padding: 0.5rem 1rem;
    z-index: 50;
  }

  .main-content {
    margin-left: 0 !important;
    padding: 1rem !important;
    padding-bottom: 5rem !important;
  }

  .grid-stats {
    grid-template-columns: 1fr !important;
    gap: 0.5rem !important;
  }

  h1 {
    font-size: 1.25rem !important;
  }

  h2 {
    font-size: 1rem !important;
  }

  .table {
    display: block;
    overflow-x: auto;
    white-space: nowrap;
  }

  .table th,
  .table td {
    padding: 0.5rem !important;
    font-size: 0.7rem !important;
  }

  .card {
    padding: 0.75rem !important;
  }

  .modal-content {
    width: 90% !important;
    margin: 0 auto;
  }
}

/* Desktop (acima de 1024px) - normal */
.sidebar-mobile {
  display: none;
}
