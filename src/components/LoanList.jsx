import { useState } from 'react'
import { Search, CheckCircle, XCircle } from 'lucide-react'
import './LoanList.css'

const LoanList = ({ loans, onCloseLoan }) => {
    const [searchTerm, setSearchTerm] = useState('')

    const filteredLoans = loans.filter(loan =>
        loan.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        loan.mobile.includes(searchTerm)
    )

    return (
        <div className="loan-list">
            <header>
                <h1>Loan Inventory</h1>
                <p>View and manage all active/closed loans</p>
            </header>

            <div className="card list-controls">
                <div className="search-bar">
                    <Search size={20} className="search-icon" />
                    <input
                        type="text"
                        placeholder="Search by name or mobile number..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="card table-card">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Customer</th>
                            <th>Type</th>
                            <th>Details</th>
                            <th>Amount</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredLoans.length === 0 ? (
                            <tr>
                                <td colSpan="7" style={{ textAlign: 'center', padding: '3rem', color: '#999' }}>
                                    No loans found.
                                </td>
                            </tr>
                        ) : (
                            filteredLoans.map((loan) => (
                                <tr key={loan.id}>
                                    <td><strong>{loan.id}</strong></td>
                                    <td>
                                        <div>{loan.customerName}</div>
                                        <small style={{ color: '#7f8c8d' }}>{loan.mobile}</small>
                                    </td>
                                    <td>
                                        {loan.type === 'gold' ? '🟡 Gold' : '⚪ Silver'}
                                    </td>
                                    <td>
                                        <div>{loan.weight}g {loan.type === 'gold' ? `(${loan.purity})` : ''}</div>
                                        {loan.sealName && <small>{loan.sealName}</small>}
                                    </td>
                                    <td>
                                        <strong>₹{Number(loan.amount).toLocaleString()}</strong>
                                    </td>
                                    <td>
                                        <span className={`status-badge ${loan.status === 'Active' ? 'status-active' : 'status-closed'}`}>
                                            {loan.status}
                                        </span>
                                    </td>
                                    <td>
                                        {loan.status === 'Active' && (
                                            <button
                                                className="btn-action"
                                                onClick={() => onCloseLoan(loan.id)}
                                                title="Mark as Closed"
                                            >
                                                <CheckCircle size={18} />
                                                <span>Close</span>
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default LoanList
