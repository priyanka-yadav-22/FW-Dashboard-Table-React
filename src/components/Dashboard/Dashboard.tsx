import EmployeeGrid from "../EmpoyeeGrid/EmployeeGrid";
import {useState} from "react";
import "./Dashboard.scss";

export default function Dashboard() {
    const [quick, setQuick] = useState("");

    return (
        <>
            <header className="dashboard-header">
                <div className="header-inner">
                    <div className="brand">FactWise • Employee Dashboard</div>
                    <div className="toolbar">
                        <input
                            placeholder="Search (name, email, skills...)"
                            value={quick}
                            onChange={(e) => setQuick(e.target.value)}
                            aria-label="Quick filter"
                        />
                    </div>
                </div>
            </header>
            <main>
                <EmployeeGrid quickFilter={quick} />
            </main>
        </>
    );
}
