import './PortTreeItem.scss';
import PortItemActionPane from './PortItemActionPane';
import type { PortTreeItemType } from '../types/PortTreeItemType';
import { useState } from 'react';
import { FaPlus } from 'react-icons/fa';

interface PortTreeItemProps {
    item: PortTreeItemType;
    readOnly?: boolean;
    onUpdate?: (item: PortTreeItemType) => void;
    onDelete?: (id: string) => void;
    onAddChild?: (parentId: string) => void;
    setFocusedNodeId?: (id: string) => void;
    makeReadOnly: (id: string, readOnly: boolean) => void;
}

function PortTreeItem({ item, onUpdate, onDelete, onAddChild, setFocusedNodeId, readOnly, makeReadOnly }: PortTreeItemProps) {
    const [isHovered, setIsHovered] = useState(false);
    const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (onUpdate) {
            onUpdate({ ...item, name: e.target.value });
        }
    };

    return (
        <div className="port-tree-item">
            <div
                onMouseEnter={(e) => {
                    e.stopPropagation();
                    setIsHovered(true);
                }}
                onMouseLeave={(e) => {
                    e.stopPropagation();
                    setIsHovered(false);
                }}
            >
                <input
                    type="text"
                    placeholder="Port Name"
                    className={`port-tree-item-input ${readOnly ? 'read-only-input' : ''}`}
                    disabled={readOnly}
                    value={item.name}
                    onChange={handleNameChange}
                    onFocus={() => setFocusedNodeId?.(item.id)}
                />

                <PortItemActionPane isVisible={isHovered} handleDelete={() => onDelete?.(item.id)} readOnly={readOnly || false} id={item.id} makeReadOnly={makeReadOnly} />
                <button className={`btn-tree-add ${isHovered ? 'btn-tree-add-hovered' : ''}`} onClick={() => onAddChild?.(item.id)}><FaPlus /></button>
            </div>

            {item.children && item.children.length > 0 && (
                <div className="port-tree-item-children">
                    {item.children.map((child) => (
                        <PortTreeItem
                            key={child.id}
                            item={child}
                            onUpdate={onUpdate}
                            onDelete={onDelete}
                            onAddChild={onAddChild}
                            setFocusedNodeId={setFocusedNodeId}
                            readOnly={child.readOnly}
                            makeReadOnly={makeReadOnly}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

export default PortTreeItem;