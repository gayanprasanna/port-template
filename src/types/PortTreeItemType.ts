export type PortTreeItemType = {
    id: string;
    name: string;
    readOnly?: boolean;
    children?: PortTreeItemType[];
    parentId?: string | null;
}