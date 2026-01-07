import { useState, useEffect } from 'react'
import Dashboard from './components/Dashboard'
import NewLoan from './components/NewLoan'
import LoanList from './components/LoanList'
import Sidebar from './components/Sidebar'
import { supabase } from './lib/supabase'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [loans, setLoans] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchLoans()
  }, [])

  const fetchLoans = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('loans')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error

      // Map DB snake_case to frontend camelCase
      const formattedLoans = data.map(loan => ({
        id: loan.loan_id,
        db_id: loan.id,
        customerName: loan.customer_name,
        familyName: loan.family_name,
        mobile: loan.mobile,
        aadhaar: loan.aadhaar,
        type: loan.type,
        weight: loan.weight,
        purity: loan.purity,
        sealName: loan.seal_name,
        amount: loan.amount,
        interest: loan.interest,
        date: loan.date,
        dueDate: loan.due_date,
        status: loan.status
      }))

      setLoans(formattedLoans)
    } catch (error) {
      console.error('Error fetching loans:', error)
      alert('Error fetching data from Supabase')
    } finally {
      setLoading(false)
    }
  }

  const addLoan = async (loan) => {
    try {
      const loanId = `LN-${Date.now()}`
      const { data, error } = await supabase
        .from('loans')
        .insert([{
          loan_id: loanId,
          customer_name: loan.customerName,
          family_name: loan.familyName,
          mobile: loan.mobile,
          aadhaar: loan.aadhaar,
          type: loan.type,
          weight: parseFloat(loan.weight),
          purity: loan.purity,
          seal_name: loan.sealName,
          amount: parseFloat(loan.amount),
          interest: parseFloat(loan.interest),
          date: loan.date,
          due_date: loan.dueDate,
          status: 'Active'
        }])
        .select()

      if (error) throw error

      await fetchLoans()
      setActiveTab('list')
    } catch (error) {
      console.error('Error adding loan:', error)
      alert('Failed to save loan to Supabase')
    }
  }

  const closeLoan = async (id) => {
    try {
      const { error } = await supabase
        .from('loans')
        .update({ status: 'Closed' })
        .eq('loan_id', id)

      if (error) throw error

      await fetchLoans()
    } catch (error) {
      console.error('Error closing loan:', error)
      alert('Failed to update loan status')
    }
  }

  return (
    <div className="app-layout">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="content">
        {activeTab === 'dashboard' && <Dashboard loans={loans} />}
        {activeTab === 'new' && <NewLoan onSave={addLoan} />}
        {activeTab === 'list' && <LoanList loans={loans} onCloseLoan={closeLoan} />}
      </main>
    </div>
  )
}

export default App
