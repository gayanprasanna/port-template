
import { FaTrash } from 'react-icons/fa';
import './PortItemActionPane.scss';

function PortItemActionPane({ handleDelete, readOnly, id, makeReadOnly, isVisible }: { handleDelete: () => void, readOnly: boolean, id: string, makeReadOnly: (id: string, readOnly: boolean) => void, isVisible: boolean }) {

    return (
        <div className={`port-item-action-pane ${isVisible ? 'port-item-action-pane-visible' : ''}`}>
            <span className="text">Read Only</span>
            <label className="switch">
                <input
                    type="checkbox"
                    defaultChecked={readOnly}
                    onChange={() => makeReadOnly(id, !readOnly)}
                />
                <span className="slider"></span>
            </label>
            <button className="delete-btn" onClick={handleDelete} title="Delete">
                <FaTrash />
            </button>
        </div>
    );
}
export default PortItemActionPane;