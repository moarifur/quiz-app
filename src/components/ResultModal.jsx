const ResultModal = ({ onConfirm }) => {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
            <div className="bg-white p-6 rounded-lg">
                <h2 className="text-xl font-bold mb-4">
                    All Questions Completed
                </h2>

                <p className="mb-4">
                    Do you want to print the answer sheet?
                </p>

                <button
                    onClick={onConfirm}
                    className="bg-blue-500 text-white px-4 py-2 rounded"
                >
                    Confirm
                </button>
            </div>
        </div>
    );
};

export default ResultModal;