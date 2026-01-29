import './App.scss'
import PortTemplate from './component/PortTemplate'
import { useState, useEffect, useRef } from 'react';

function App() {
  const [focusedNodeId, setFocusedNodeId] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const onFocusNode = (id: string) => {
    console.log('Focus node id:', id);
    setFocusedNodeId(id);
  };

  // Better approach: Use document-level click listener with useEffect
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      
      // Check if click is on an input element
      const isInputClick = target.tagName === 'INPUT' || 
                          target.closest('input') !== null ||
                          target.closest('.port-tree-item-input') !== null ||
                          target.closest('#sibling-add-btn') !== null;
      
      // If not clicking on input and we have a focused node, clear it
      if (!isInputClick && focusedNodeId !== null) {
        console.log('Clicked outside input, clearing focus');
        setFocusedNodeId(null);
      }
    };

    // Add event listener to document
    document.addEventListener('mousedown', handleClickOutside);

    // Cleanup on unmount
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [focusedNodeId]); // Re-run when focusedNodeId changes

  return (
    <div ref={containerRef}>
      <PortTemplate focusedNodeId={focusedNodeId} onFocusNode={onFocusNode} />
    </div>
  )
}

export default App
