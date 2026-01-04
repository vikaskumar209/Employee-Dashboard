import { useState, useRef, useMemo, useCallback, useEffect } from "react";
import '../Style/Dashboard.css';
import { mockdata, INDIA_STATES } from '../MockData/Contants'
import { Table } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import EmployeeForm from '../Pages/EmployeeForm';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { FiEdit, FiTrash2 } from "react-icons/fi";
import {
    ColumnDef,
    flexRender,
    getCoreRowModel,
    useReactTable,
} from '@tanstack/react-table';
const Dashboard = () => {
    const [data, setData] = useState<any>(() => {
        const savedData = localStorage.getItem("employees");
        if (savedData) {
            return JSON.parse(savedData);
        } else {
            localStorage.setItem("employees", JSON.stringify(mockdata));
            return mockdata;
        }
    });
    useEffect(() => {
        localStorage.setItem("employees", JSON.stringify(data));
    }, [data]);

    const [searchTerm, setSearchTerm] = useState("");
    const [filterStatus, setFilterStatus] = useState("All");
    const [filterGender, setFilterGender] = useState("All");
    const [showModal, setShowModal] = useState(false);
    const [editingEmployee, setEditingEmployee] = useState<any>(null);
    const [isEditing, setIsEditing] = useState(false);
    const tableRef = useRef<any>(null);
    const [formData, setFormData] = useState<any>({ fullName: "", gender: "", dob: "", state: "", activeStatus: true, profileImage: null, description: "" });
    const [isExporting, setIsExporting] = useState(false);

    const filteredData = useMemo(() => {
        return data?.filter((emp: any) => {
            const nameMatch = emp?.fullName?.toLowerCase().includes(searchTerm.toLowerCase());
            const statusMatch = filterStatus === "All" || (filterStatus === "Active" ? emp?.isActive : !emp?.isActive);
            const genderMatch = filterGender === "All" || emp?.gender === filterGender;
            return nameMatch && statusMatch && genderMatch;
        });
    }, [data, searchTerm, filterStatus, filterGender]);

    const columns: ColumnDef<any>[] = useMemo(() => [
        {
            header: 'EMPLOYEE',
            cell: ({ row }) => (
                <div className="employee-cell">
                    <img src={row?.original?.profileImage} alt="profile" className="profile-img" />
                    <div>
                        <strong>{row?.original?.fullName}</strong>
                        <div className="emp-id">{row?.original?.id}</div>
                    </div>
                </div>
            ),
        },
        {
            accessorKey: 'gender',
            header: 'GENDER',
        },
        {
            accessorKey: 'dob',
            header: 'DOB',
            cell: ({ getValue }) => {
                const val = getValue() as string;
                if (!val) return "-";
                const [year, month, day] = val.split("-");
                return `${day}-${month}-${year}`;
            }
        },
        {
            accessorKey: 'state',
            header: 'STATE',
        },
        {
            accessorKey: 'isActive',
            header: 'STATUS',
            cell: ({ getValue }) => (
                <div className="status-badge">
                    <span className={getValue() ? 'active' : 'inactive'}>
                        {getValue() ? 'Active' : 'Inactive'}
                    </span>
                </div>
            ),
        },
        {
            header: 'ACTIONS',
            cell: ({ row }) => (
                <div className="action-icons">
                    <button
                        onClick={() => UpdateItems(row.original.id)}
                        className="action-btn edit-btn"
                        title="Edit"
                    >
                        <FiEdit style={{ color: "black" }} size={28} />
                    </button>

                    <button
                        onClick={() => DeleteItems(row.original.id)}
                        className="action-btn delete-btn"
                        title="Delete"
                    >
                        <FiTrash2 style={{ color: "black" }} size={28} />
                    </button>
                </div>
            ),
        },
    ], [data]);
    const table = useReactTable({
        data: filteredData,
        columns,
        getCoreRowModel: getCoreRowModel(),
    });

    const exporttoPDf = useCallback(async () => {
        if (!tableRef.current || isExporting) return;

        setIsExporting(true);
        try {
            // Create canvas from table
            const canvas = await html2canvas(tableRef.current, {
                scale: 2,
                logging: false,
                useCORS: true,
                allowTaint: true,
            });

            // Create PDF
            const imgWidth = 210; // A4 width in mm
            const imgHeight = (canvas.height * imgWidth) / canvas.width;
            const pdf = new jsPDF('p', 'mm', 'a4');
            const pageHeight = pdf.internal.pageSize.getHeight();
            const pageWidth = pdf.internal.pageSize.getWidth();

            // Add header
            pdf.setFontSize(18);
            pdf.text('Employee Management Report', pageWidth / 2, 15, { align: 'center' });

            // Add generation date
            pdf.setFontSize(15);
            pdf.text(`Generated on: ${new Date().toLocaleDateString()}`, pageWidth / 2, 22, { align: 'center' });

            // Add table
            const imgData = canvas.toDataURL('image/png');
            let heightLeft = imgHeight;
            let position = 30;

            pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight - position;

            while (heightLeft >= 0) {
                position = heightLeft - imgHeight;
                pdf.addPage();
                pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
                heightLeft -= pageHeight;
            }

            // Download PDF
            pdf.save(`Employee_Report_${new Date().toISOString().split('T')[0]}.pdf`);
        } catch (error) {
            console.error('Error generating PDF:', error);
            alert('Failed to generate PDF');
        } finally {
            setIsExporting(false);
        }
    }, [isExporting]);
    const DeleteItems = ((Itemid: any) => {
        setData((prevData: any) => prevData?.filter((emp: any) => emp.id !== Itemid));
    });
    //using callback hooks in a functions
    const UpdateItems = useCallback((Itemid: any) => {
        const employeeToEdit = data?.find((emp: any) => emp?.id === Itemid);
        if (employeeToEdit) {
            setIsEditing(true);
            setEditingEmployee(employeeToEdit);
            setFormData({
                fullName: employeeToEdit?.fullName,
                gender: employeeToEdit?.gender,
                dob: employeeToEdit?.dob,
                state: employeeToEdit?.state,
                activeStatus: employeeToEdit?.isActive,
                profileImage: employeeToEdit?.profileImage,
                description: employeeToEdit?.description || "",
            });
            setShowModal(true);
        }
    }, [data]);

    const handleAddEmployee = (() => {
        setIsEditing(false);
        setEditingEmployee(null);
        setFormData({
            fullName: "",
            gender: "",
            dob: "",
            state: "",
            activeStatus: true,
            profileImage: null,
            description: "",
        });
        setShowModal(true);
    });

    const handleSaveUpdate = useCallback(() => {
        setData((prevData: any) => {
            if (isEditing) {
                // Update existing employee
                return prevData?.map((emp: any) =>
                    emp.id === editingEmployee.id
                        ? { ...emp, fullName: formData?.fullName, gender: formData?.gender, dob: formData?.dob, state: formData?.state, isActive: formData?.activeStatus, profileImage: formData?.profileImage, description: formData?.description }
                        : emp
                );
            } else {
                // Add new employee
                const newId = prevData.length > 0 ? Math.max(...prevData.map((e: any) => parseInt(e.id.replace('EMP', '')))) + 1 : 1;
                const newEmployee = {
                    id: `EMP${String(newId).padStart(3, '0')}`,
                    fullName: formData?.fullName,
                    gender: formData?.gender,
                    dob: formData?.dob,
                    state: formData?.state,
                    isActive: formData?.activeStatus,
                    profileImage: formData?.profileImage ?? 'https://picsum.photos/seed/employee/200',
                    createdAt: new Date().toISOString(),
                    description: formData?.description
                };
                return [...prevData, newEmployee];
            }
        });
        setShowModal(false);
        setEditingEmployee(null);
        setFormData({
            fullName: "",
            gender: "",
            dob: "",
            state: "",
            activeStatus: true,
            profileImage: null,
            description: "",
        });
        setIsEditing(false);
    }, [isEditing, editingEmployee, formData]);
    const handleInputChange = useCallback((e: any) => {
        const { name, value, type, checked } = e.target;
        setFormData((prev: any) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    }, []);

    const handleModalClose = useCallback(() => {
        setShowModal(false);
        setIsEditing(false);
        setEditingEmployee(null);
        setFormData({
            fullName: "",
            gender: "",
            dob: "",
            state: "",
            activeStatus: true,
            profileImage: null,
            description: "",
        });
    }, []);



    return (
        <div className="dashboard-container">
            <div className="dashboard-header">
                <h2>Employee Management Dashboard</h2>
                <button className="add-btn" onClick={handleAddEmployee}>+ Add Employee</button>
            </div>

            <div className="card-grid">
                <div className="stat-card">
                    <div className="icon purple">👥</div>
                    <div>
                        <p>Total Employees</p>
                        <h3>{data?.length}</h3>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="icon green">✅</div>
                    <div>
                        <p>Active Employees</p>
                        <h3>{data?.filter((e: any) => e?.isActive)?.length}</h3>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="icon red">❌</div>
                    <div>
                        <p>Inactive Staff</p>
                        <h3>{data?.filter((e: any) => !e?.isActive)?.length}</h3>
                    </div>
                </div>
            </div>

            <div className="table-header-section">
                <div className="search-bar">
                    <span className="search-icon">🔍</span>
                    <input
                        type="text"
                        placeholder="Search by name..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="table-actions">
                    <select
                        className="filter-select"
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                    >
                        <option>All</option>
                        <option>Active</option>
                        <option>Inactive</option>
                    </select>
                    <select
                        className="filter-select"
                        value={filterGender}
                        onChange={(e) => setFilterGender(e.target.value)}
                    >
                        <option>All</option>
                        <option>Male</option>
                        <option>Female</option>
                        <option>Other</option>
                    </select>
                    <button onClick={exporttoPDf} className="export-btn" disabled={isExporting}>
                        <i className="bi bi-download"></i> {isExporting ? 'Exporting...' : 'Export PDF'}
                    </button>
                </div>
            </div>

            <div className="table-wrapper" ref={tableRef}>
                <Table striped hover responsive className="custom-table">
                    <thead>
                        {table?.getHeaderGroups()?.map((headerGroup: any) => (
                            <tr key={headerGroup?.id}>
                                {headerGroup?.headers?.map((header: any) => (
                                    <th key={header?.id}>
                                        {flexRender(
                                            header?.column?.columnDef?.header,
                                            header.getContext()
                                        )}
                                    </th>
                                ))}
                            </tr>
                        ))}
                    </thead>
                    <tbody>
                        {table?.getRowModel()?.rows?.map((row) => (
                            <tr key={row?.id}>
                                {row?.getVisibleCells()?.map(cell => (
                                    <td key={cell?.id}>
                                        {flexRender(cell?.column?.columnDef?.cell, cell?.getContext())}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </Table>
            </div>
            {showModal &&
                <EmployeeForm
                    showModal={showModal}
                    onHide={handleModalClose}
                    formData={formData}
                    onInputChange={handleInputChange}
                    onSave={handleSaveUpdate}
                    isEditing={isEditing}
                    US_STATES={INDIA_STATES}
                    profileImage={formData.profileImage}
                    Description={formData.description}
                />
            }
        </div>
    )
}
export default Dashboard;
