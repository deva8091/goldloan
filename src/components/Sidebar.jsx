import { LayoutDashboard, PlusCircle, List } from 'lucide-react'
import './Sidebar.css'

const Sidebar = ({ activeTab, setActiveTab }) => {
    const menuItems = [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'new', label: 'New Loan', icon: PlusCircle },
        { id: 'list', label: 'Loan List', icon: List },
    ]

    return (
        <aside className="sidebar">
            <div className="logo">
                <h2>GoldLoan</h2>
                <p>Finance Manager</p>
            </div>
            <nav>
                {menuItems.map((item) => {
                    const Icon = item.icon
                    return (
                        <button
                            key={item.id}
                            className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                            onClick={() => setActiveTab(item.id)}
                        >
                            <Icon size={20} />
                            <span>{item.label}</span>
                        </button>
                    )
                })}
            </nav>
        </aside>
    )
}

export default Sidebar
