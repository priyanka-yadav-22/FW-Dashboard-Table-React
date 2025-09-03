import {useCallback, useEffect, useMemo, useRef, useState} from "react";
import { AgGridReact } from "ag-grid-react";
import { ModuleRegistry } from "ag-grid-community";
import { AllCommunityModule } from "ag-grid-community";
import type { ColDef, GridApi, ICellRendererParams, ValueGetterParams, ValueFormatterParams } from "ag-grid-community";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-quartz.css";
import {employees} from "../../assets/assessment_data";
import type {Employee, EmployeeGridProps} from "../../model/employee.model";
import "./EmployeeGrid.scss";

ModuleRegistry.registerModules([AllCommunityModule]);

export default function EmployeeGrid({ quickFilter }: EmployeeGridProps) {
    const gridRef = useRef<AgGridReact<Employee> | null>(null);
    const [gridApi, setGridApi] = useState<GridApi | null>(null);
    const [pageSize] = useState(10);

    const rowData: Employee[] = (employees as Employee[]) ?? [];

    function SkillsRenderer(p: ICellRendererParams<Employee>) {
        const value = p.value;
        const skills: string[] = Array.isArray(value)
            ? value
            : typeof value === "string"
                ? value.split(",").map(s => s.trim())
                : [];

        return (
            <div className="skills-cell">
                {skills.map((s, i) => (
                    <span key={i} className="badge gray">{s}</span>
                ))}
            </div>
        );
    }

    const defaultColDef = useMemo<ColDef>(() => ({
        sortable: true,
        resizable: true,
        cellStyle: { textAlign: "left" },
    }), []);

    const colDefs = useMemo(() => [
        { headerName: "#", valueGetter: (p: ValueGetterParams<Employee>) => p.node ? p.node.rowIndex + 1 : 0, width: 70, pinned: "left" },
        { headerName: "Name", valueGetter: (p: ValueGetterParams<Employee>) => `${p.data!.firstName} ${p.data!.lastName}`, pinned: "left", minWidth: 160 },
        { field: "email", minWidth: 220 },
        { field: "department" },
        { field: "position", minWidth: 160 },
        { field: "location" },
        { field: "age", width: 80 },
        { field: "hireDate", headerName: "Hired", valueFormatter: (p: ValueFormatterParams<Employee>) => p.value ? new Date(p.value).toLocaleDateString("en-GB") : "", minWidth: 140 },
        { field: "salary", valueFormatter: (p: ValueFormatterParams<Employee>) => p.value?.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }), minWidth: 140 },
        { field: "performanceRating", headerName: "Rating", width: 110 },
        { field: "projectsCompleted", headerName: "Projects", width: 120 },
        { field: "isActive", headerName: "Status", cellRenderer: (p: ICellRendererParams<Employee>) => <span className={`badge ${p.value ? "green" : "gray"}`}>{p.value ? "Active" : "Inactive"}</span>, width: 100, valueGetter: (p: ValueGetterParams<Employee>) => p.data!.isActive ? "Active" : "Inactive" },
        { field: "skills", cellRenderer: SkillsRenderer, minWidth: 260 },
        { field: "manager", minWidth: 160 },
        { field: "id", hide: true },
    ] as ColDef<Employee>[], []);

    const onGridReady = useCallback((params: { api: GridApi }) => {
        setGridApi(params.api);
        params.api.setGridOption("paginationPageSize" as any, pageSize);
    }, [pageSize]);

    useEffect(() => {
        if (gridApi) {
            gridApi.setGridOption("quickFilterText" as any, quickFilter);
        }
    }, [quickFilter, gridApi]);

    return (
        <div className="employee-grid ag-theme-quartz custom-grid">
            <AgGridReact<Employee>
                ref={gridRef}
                rowData={rowData}
                columnDefs={colDefs}
                defaultColDef={defaultColDef}
                getRowId={(p) => String(p.data.id)}
                pagination
                animateRows
                onGridReady={onGridReady}
                rowSelection="multiple"
                rowHeight={42}
                headerHeight={48}
            />
        </div>
    );
}
