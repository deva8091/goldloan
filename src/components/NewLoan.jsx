import { useState } from 'react'
import './NewLoan.css'

const NewLoan = ({ onSave }) => {
    const [formData, setFormData] = useState({
        customerName: '',
        familyName: '',
        mobile: '',
        aadhaar: '',
        type: 'gold',
        weight: '',
        purity: '22K',
        sealName: '',
        amount: '',
        interest: '',
        date: new Date().toISOString().split('T')[0],
        dueDate: ''
    })

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        onSave(formData)
    }

    return (
        <div className="new-loan">
            <header>
                <h1>Create New Loan</h1>
                <p>Enter customer and gold/silver details</p>
            </header>

            <form onSubmit={handleSubmit}>
                <div className="card">
                    <h3>1. Customer Details</h3>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Customer Name</label>
                            <input name="customerName" value={formData.customerName} onChange={handleChange} required placeholder="Full Name" />
                        </div>
                        <div className="form-group">
                            <label>Family Name</label>
                            <input name="familyName" value={formData.familyName} onChange={handleChange} required placeholder="Father/Spouse Name" />
                        </div>
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Mobile Number</label>
                            <input type="tel" name="mobile" value={formData.mobile} onChange={handleChange} required placeholder="10-digit mobile" />
                        </div>
                        <div className="form-group">
                            <label>Aadhaar Number</label>
                            <input type="text" name="aadhaar" value={formData.aadhaar} onChange={handleChange} required placeholder="12-digit Aadhaar" />
                        </div>
                    </div>
                </div>

                <div className="card">
                    <h3>2. Item Selection</h3>
                    <div className="radio-group">
                        <div className="radio-option">
                            <input type="radio" id="gold" name="type" value="gold" checked={formData.type === 'gold'} onChange={handleChange} />
                            <label htmlFor="gold">🟡 Gold</label>
                        </div>
                        <div className="radio-option">
                            <input type="radio" id="silver" name="type" value="silver" checked={formData.type === 'silver'} onChange={handleChange} />
                            <label htmlFor="silver">⚪ Silver</label>
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Weight (grams)</label>
                            <input type="number" step="0.01" name="weight" value={formData.weight} onChange={handleChange} required />
                        </div>
                        {formData.type === 'gold' && (
                            <div className="form-group">
                                <label>Purity</label>
                                <select name="purity" value={formData.purity} onChange={handleChange}>
                                    <option value="22K">22K</option>
                                    <option value="24K">24K</option>
                                </select>
                            </div>
                        )}
                    </div>
                    {formData.type === 'gold' && (
                        <div className="form-group">
                            <label>Seal Name</label>
                            <input name="sealName" value={formData.sealName} onChange={handleChange} placeholder="e.g., Shop Mark, Hallmark" />
                        </div>
                    )}
                </div>

                <div className="card">
                    <h3>3. Lending Details</h3>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Lending Amount (₹)</label>
                            <input type="number" name="amount" value={formData.amount} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label>Monthly Interest (%)</label>
                            <input type="number" step="0.1" name="interest" value={formData.interest} onChange={handleChange} required />
                        </div>
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Loan Date</label>
                            <input type="date" name="date" value={formData.date} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label>Due Date</label>
                            <input type="date" name="dueDate" value={formData.dueDate} onChange={handleChange} required />
                        </div>
                    </div>
                </div>

                <div className="form-actions">
                    <button type="submit" className="btn-primary">Save Loan Entry</button>
                </div>
            </form>
        </div>
    )
}

export default NewLoan
