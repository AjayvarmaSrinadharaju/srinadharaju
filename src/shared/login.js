
import { useState } from "react";

function Login() {

    const [isModalOpen, setIsModalOpen] = useState(false);

    function handleLoginBtn() {
        setIsModalOpen(!isModalOpen);
    }

    return (
        <div>

            {/* Login Button */}
            <button
                className="btn btn-primary m-2"
                onClick={handleLoginBtn}
            >
                Login
            </button>

            {/* Bootstrap Modal */}
            {isModalOpen && (
                <div
                    className="modal d-block"
                    tabIndex="-1"
                    role="dialog"
                >
                    <div className="modal-dialog">
                        <div className="modal-content">

                            {/* Modal Header */}
                            <div className="modal-header">
                                <h5 className="modal-title">
                                    Login
                                </h5>

                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={handleLoginBtn}
                                ></button>
                            </div>

                            {/* Modal Body */}
                            <div className="modal-body">
                                <p>Modal body text goes here.</p>
                            </div>

                            {/* Modal Footer */}
                            <div className="modal-footer">

                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={handleLoginBtn}
                                >
                                    Close
                                </button>

                                <button
                                    type="button"
                                    className="btn btn-primary"
                                >
                                    Save Changes
                                </button>

                            </div>

                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}

export default Login;
