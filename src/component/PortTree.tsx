
import './PortTree.scss';
import PortTreeItem from './PortTreeItem';
import type { PortTreeItemType } from '../types/PortTreeItemType';

interface PortTreeProps {
    portTree: PortTreeItemType[];
    handleAddChild: (parentId: string) => void;
    setFocusedNodeId: (id: string) => void;
    handleDelete: (id: string) => void;
    makeReadOnly: (id: string, readOnly: boolean) => void;
    handleUpdate: (updatedItem: PortTreeItemType) => void;
}

function PortTree({ portTree, handleAddChild, setFocusedNodeId, handleDelete, makeReadOnly, handleUpdate }: PortTreeProps) {

    return (
        <div className="port-tree">
            {portTree.map((item) => (
                <PortTreeItem
                    key={item.id}
                    item={item}
                    readOnly={item.readOnly}
                    makeReadOnly={makeReadOnly}
                    onUpdate={handleUpdate}
                    onDelete={handleDelete}
                    onAddChild={handleAddChild}
                    setFocusedNodeId={setFocusedNodeId}
                />
            ))}
        </div>
    );
}

export default PortTree;