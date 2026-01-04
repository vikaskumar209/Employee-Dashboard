import { useState, useRef } from "react";
import { Modal, Button } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "../Style/EmployeeForm.css";
const EmployeeForm = ({ showModal, onHide, formData, onInputChange, onSave, isEditing, US_STATES, profileImage, Description }: any) => {
    const fileInputRef = useRef<any>(null);
    const [preview, setPreview] = useState<string>(profileImage || null);
    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };
    const handleImageChange = (e: any) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onloadend = () => {
            setPreview(reader.result as string);
            onInputChange({
                target: {
                    name: "profileImage",
                    value: reader.result
                }
            });
        };
        reader.readAsDataURL(file);
    };
    return (
        <Modal show={showModal} onHide={onHide} centered size="lg">
            <Modal.Header closeButton>
                <Modal.Title>
                    {isEditing ? "Edit Employee" : "Add New Employee"}
                </Modal.Title>
            </Modal.Header>

            <Modal.Body>
                <div className="row g-4">
                    <div className="col-md-3 text-center">
                        <div
                            className="upload-box"
                            onClick={handleUploadClick}
                            style={{ cursor: "pointer" }}
                        >
                            {preview ? (
                                <img
                                    src={preview}
                                    alt="profile"
                                    className="img-fluid"
                                    style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "10px" }}
                                />
                            ) : (
                                <>
                                    <span style={{ fontSize: "24px" }}>⬆</span>
                                    <p>Click to upload</p>
                                </>
                            )}
                        </div>
                        <input
                            type="file"
                            ref={fileInputRef}
                            accept="image/*"
                            capture="environment"
                            style={{ display: "none" }}
                            onChange={handleImageChange}
                        />
                    </div>

                    <div className="col-md-9">
                        <div className="mb-3">
                            <label className="form-label">Full Name</label>
                            <input
                                type="text"
                                name="fullName"
                                className="form-control"
                                placeholder="John Doe"
                                value={formData.fullName}
                                onChange={onInputChange}
                                required
                            />
                        </div>
                        <div className="row">
                            <div className="col-md-6 mb-3">
                                <label className="form-label">Gender</label>
                                <select
                                    name="gender"
                                    className="form-control"
                                    value={formData.gender}
                                    onChange={onInputChange}
                                    required
                                >
                                    <option value="">Select</option>
                                    <option>Male</option>
                                    <option>Female</option>
                                    <option>Other</option>
                                </select>
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label">DOB</label>
                                <input
                                    type="date"
                                    name="dob"
                                    className="form-control"
                                    value={formData.dob}
                                    onChange={onInputChange}
                                />
                            </div>
                        </div>
                        <div className="row align-items-center">
                            <div className="col-md-6 mb-3">
                                <label className="form-label">State</label>
                                <select
                                    name="state"
                                    className="form-control"
                                    value={formData?.state}
                                    onChange={onInputChange}
                                    required
                                >
                                    <option value="">Select State</option>
                                    {US_STATES.map((s: any) => (
                                        <option key={s}>{s}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="col-md-6 mb-3 d-flex align-items-center gap-3">
                                <label className="fw-semibold mb-0">Active Status</label>
                                <div className="form-check form-switch mt-3">
                                    <input
                                        className="form-check-input"
                                        type="checkbox"
                                        checked={formData.activeStatus}
                                        onChange={(e) =>
                                            onInputChange({
                                                target: {
                                                    name: "activeStatus",
                                                    value: e.target.checked
                                                }
                                            })
                                        }
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-4">
                    <div className="d-flex justify-content-between">
                        <label className="form-label">Professional Bio</label>
                    </div>
                    <textarea
                        name="description"
                        value={formData?.description}
                        onChange={onInputChange}
                        className="form-control"
                        rows={3}
                        placeholder="Brief professional summary..."
                    />
                </div>
            </Modal.Body>

            <Modal.Footer className="justify-content-between">
                <Button variant="link" onClick={onHide}>
                    Cancel
                </Button>
                <Button variant="primary" onClick={onSave} disabled={!formData.fullName || !formData.gender}>
                    {isEditing ? "Save Changes" : "Create Employee"}
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default EmployeeForm;
