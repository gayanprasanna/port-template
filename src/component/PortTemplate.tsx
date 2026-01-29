import './PortTemplate.scss';
import PortTree from './PortTree';
import { useState, useRef } from 'react';
import type { PortTreeItemType } from '../types/PortTreeItemType';
import { FaPlus } from 'react-icons/fa';
function PortTemplate({ focusedNodeId, onFocusNode }: { focusedNodeId: string | null, onFocusNode: (id: string) => void }) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const initialPortTree = [
    {
      id: '0',
      name: 'Root Port 0',
      readOnly: false,
      children: [
        {
          id: '0.0',
          name: 'Child Port 0.0',
          readOnly: true,
          children: [
            {
              id: '0.0.0',
              name: 'Nested Port 0.0.0',
              readOnly: false,
              children: []
            }
          ]
        },
        {
          id: '0.1',
          name: 'Child Port 0.1',
          readOnly: false,
          children: []
        }
      ]
    },
    {
      id: '1',
      name: 'Root Port 1',
      readOnly: false,
      children: []
    },
    {
      id: '2',
      name: 'Root Port 2',
      readOnly: false,
      children: [
        {
          id: '2.0',
          name: 'Child Port 2.0',
          readOnly: false,
          children: []
        }
      ]
    }
  ];
  const [portTree, setPortTree] = useState<PortTreeItemType[]>(initialPortTree);

  const handleAddChild = (parentId: string) => {
    addChildRecursive(portTree, parentId);
  };

  const handleAdd = () => {
    addSiblingRecursive(portTree);
    onFocusNode('');
  };

  const handleDelete = (id: string) => {
    const deletedTree = deleteRecursive(portTree, id);
    setPortTree(deletedTree);
  };
  const makeReadOnly = (id: string, readOnly: boolean) => {
    updateReadOnlyRecursive(portTree, id, readOnly);
  };
  const handleUpdate = (updatedItem: PortTreeItemType) => {
    updateItemRecursive(portTree, updatedItem);
  };
  const handleImport = () => {
    fileInputRef.current?.click();
  };
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type === 'application/json') {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const jsonData = JSON.parse(e.target?.result as string);
          if (Array.isArray(jsonData)) {
            setPortTree(jsonData);
            onFocusNode('');
          } else {
            alert('Invalid JSON format. Expected an array of port items.');
          }
        } catch (error) {
          alert('Error parsing JSON file: ' + (error as Error).message);
        }
      };
      reader.readAsText(file);
    } else {
      alert('Please select a valid JSON file.');
    }
    // Reset the input value so the same file can be selected again
    if (event.target) {
      event.target.value = '';
    }
  };
  const handleSave = () => {
    handleSaveToFile(portTree, `port-template`);
  };

  const handleSaveToFile = (jsonData: PortTreeItemType[], filename: string) => {
    const fileData = JSON.stringify(jsonData, null, 2);
    const blob = new Blob([fileData], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.download = `${filename}.json`;
    link.href = url;
    link.click();
    URL.revokeObjectURL(url);
  };

  const deleteRecursive = (tree: PortTreeItemType[], id: string) => {
    return tree.filter((item) => {
      if (item.id !== id) {
        if (item?.children?.length && item?.children?.length > 0) {
          item.children = deleteRecursive(item.children, id);
        }
        return true;
      }
      return false;
    });
  };

  const addChildRecursive = (tree: PortTreeItemType[], parentId: string) => {
    tree.map((item, index) => {
      if (item.id === parentId) {
        const lastChildId = tree[index].children && tree[index].children?.length > 0 ? tree[index].children?.at(-1)?.id?.split('.')?.at(-1) : undefined;
        const idFromParent = tree[index].children && tree[index].children?.length > 0 ? tree[index].children?.at(-1)?.id?.split('.')?.slice(0, -1).join('.') : parentId;
        const newChildId = lastChildId !== undefined ? `${idFromParent}.${Number(lastChildId) + 1}` : `${idFromParent}.0`;
        tree[index].children?.push({ id: `${newChildId}`, name: 'New Child', readOnly: false, children: [] });
        setPortTree([...tree]);

      } else if (item?.children?.length && item?.children?.length > 0) {
        addChildRecursive(item.children, parentId);
      }
      setPortTree([...portTree]);
    });
  }
  const addSiblingRecursive = (tree: PortTreeItemType[]) => {
    tree.map((item) => {
      if (item.id === focusedNodeId) {
        const lastSiblingId = tree.at(-1)?.id?.split('.')?.at(-1);
        const idFromParent = tree.at(-1)?.id?.split('.')?.slice(0, -1).join('.');
        const newSiblingId = lastSiblingId !== undefined && idFromParent ? `${idFromParent}.${Number(lastSiblingId) + 1}` : lastSiblingId !== undefined ? `${Number(lastSiblingId) + 1}` : '0';
        tree.push({ id: `${newSiblingId}`, name: 'New Sibling', readOnly: false, children: [] });
        setPortTree([...tree]);

      } else if (item?.children?.length && item?.children?.length > 0) {
        addSiblingRecursive(item.children);
      }
      setPortTree([...portTree]);
    });
  }

  const updateReadOnlyRecursive = (tree: PortTreeItemType[], id: string, readOnly: boolean) => {
    tree.map((item) => {
      if (item.id === id) {
        item.readOnly = readOnly;
      } else if (item?.children?.length && item?.children?.length > 0) {
        updateReadOnlyRecursive(item.children, id, readOnly);
      }
    });
    setPortTree([...tree]);
  }

  const updateItemRecursive = (tree: PortTreeItemType[], updatedItem: PortTreeItemType) => {
    tree.map((item) => {
      if (item.id === updatedItem.id) {
        item.name = updatedItem.name;
      } else if (item?.children?.length && item?.children?.length > 0) {
        updateItemRecursive(item.children, updatedItem);
      }
    });
    setPortTree([...tree]);
  }
  return (
    <div className="container">
      <input
        ref={fileInputRef}
        type="file"
        accept="application/json,.json"
        onChange={handleFileChange}
        style={{ display: 'none' }}
      />
      <div className="header">
        <div className="header-left">
          <button className="btn btn-add" id="sibling-add-btn" onClick={handleAdd}>
            <FaPlus />
          </button>
        </div>


        <div className="header-right">
          <button className="btn btn-secondary" onClick={handleImport}>
            Import
          </button>
          <button className="btn btn-primary" onClick={handleSave}>
            Save
          </button>
        </div>
      </div>
      <div className="content">
        <PortTree portTree={portTree} handleAddChild={handleAddChild} setFocusedNodeId={onFocusNode} handleDelete={handleDelete} makeReadOnly={makeReadOnly} handleUpdate={handleUpdate} />
      </div>
    </div>
  )
}

export default PortTemplate