import { TrendingUp, Banknote, FileText, Activity } from 'lucide-react'
import './Dashboard.css'

const Dashboard = ({ loans }) => {
    const today = new Date().toISOString().split('T')[0]
    const currentMonth = new Date().getMonth()
    const currentYear = new Date().getFullYear()

    const dailyStats = loans.filter(l => l.date === today).reduce((acc, curr) => ({
        amount: acc.amount + Number(curr.amount),
        count: acc.count + 1,
        interest: acc.interest + (Number(curr.amount) * Number(curr.interest) / 100)
    }), { amount: 0, count: 0, interest: 0 })

    const monthlyStats = loans.filter(l => {
        const d = new Date(l.date)
        return d.getMonth() === currentMonth && d.getFullYear() === currentYear
    }).reduce((acc, curr) => ({
        amount: acc.amount + Number(curr.amount),
        count: acc.count + 1,
        interest: acc.interest + (Number(curr.amount) * Number(curr.interest) / 100)
    }), { amount: 0, count: 0, interest: 0 })

    const activeCount = loans.filter(l => l.status === 'Active').length

    const StatCard = ({ title, value, icon: Icon, color }) => (
        <div className="card stat-card">
            <div className={`icon-wrapper ${color}`}>
                <Icon size={24} />
            </div>
            <div className="stat-content">
                <p className="stat-title">{title}</p>
                <h3 className="stat-value">{value}</h3>
            </div>
        </div>
    )

    return (
        <div className="dashboard">
            <header>
                <h1>Shop Analytics</h1>
                <p>Overview of lending performance</p>
            </header>

            <section className="section">
                <h2>Daily Overview - Today</h2>
                <div className="stats-grid">
                    <StatCard title="Total Lent" value={`₹${dailyStats.amount.toLocaleString()}`} icon={Banknote} color="blue" />
                    <StatCard title="Bills Processed" value={dailyStats.count} icon={FileText} color="orange" />
                    <StatCard title="Expected Interest" value={`₹${dailyStats.interest.toFixed(2)}`} icon={TrendingUp} color="green" />
                    <StatCard title="Active Loans" value={activeCount} icon={Activity} color="purple" />
                </div>
            </section>

            <section className="section">
                <h2>Monthly Performance</h2>
                <div className="stats-grid">
                    <StatCard title="Total Lent" value={`₹${monthlyStats.amount.toLocaleString()}`} icon={Banknote} color="blue" />
                    <StatCard title="Total Bills" value={monthlyStats.count} icon={FileText} color="orange" />
                    <StatCard title="Total Interest" value={`₹${monthlyStats.interest.toFixed(2)}`} icon={TrendingUp} color="green" />
                </div>
            </section>
        </div>
    )
}

export default Dashboard
