import { useMemo, useState } from "react";
import { TiArrowUnsorted } from "react-icons/ti";
import { TiArrowSortedDown } from "react-icons/ti";
import { TiArrowSortedUp } from "react-icons/ti";
import { FaSearch } from "react-icons/fa";
import Input from "./input";

interface DataTableProps {
  data: any[];
  columns: DataTableColumn[]
  showSearch?: boolean
  children?: React.ReactNode
}

export interface DataTableColumn<T = any> {
  name: string;
  selector: (item: T) => any
  sortable?: boolean;
  renderer?: (item: T) => React.ReactNode
}

interface Sort {
  fieldIndex: number,
  ascending: boolean;
}


export default function DataTable({children, data, columns, showSearch = true}: DataTableProps) {
  const [search, setSearch] = useState<string>("")
  const [sort, setSort] = useState<Sort>()

   const filteredData = useMemo(() => {
    return data.filter(item =>
      columns.some(column => String(column.selector(item)).toLowerCase().includes(search.toLowerCase()))
    );
  }, [search, columns, data]);

  const sortedData = useMemo(() => {
    if (!sort) return filteredData;

    const column = columns[sort.fieldIndex];

    return [...filteredData].sort((a, b) => {
      const valA = column.selector(a);
      const valB = column.selector(b);

      if (typeof valA === "number" && typeof valB === "number") {
        return sort.ascending ? valA - valB : valB - valA;
      }

      return sort.ascending 
        ? String(valA).localeCompare(String(valB)) 
        : String(valB).localeCompare(String(valA));
    });
  }, [sort, filteredData]);

   const handleSort = (fieldIndex: number) => {
    setSort((prev) => {
      return { fieldIndex, ascending: prev ? prev.fieldIndex == fieldIndex ? !prev.ascending : false : false };
    })
  };

  return (
    <div>
      { 
        showSearch && 
        <div className="p-6 border-b border-gray-300">
          <Input onChange={(e) => setSearch(e.target.value)} placeholder="Search"/>            
        </div>
      }
 
     
        <table className="w-full">
          <thead> 
            <tr>
              {columns.map((column, index) => {
                return (
                  <th key={column.name} onClick={() => {column.sortable && handleSort(index)}} className="p-4">
                    <div className="flex items-center gap-2">
                      <div className="text-sm whitespace-nowrap">{column.name}</div>
                      {column.sortable && (sort?.fieldIndex == index ? sort.ascending ? <TiArrowSortedDown /> : <TiArrowSortedUp /> : <TiArrowUnsorted />)}
                    </div>
                  </th>
                )
              })}
            </tr>
          </thead>
          { sortedData.length !== 0 && (
            <tbody className="border-t border-gray-300">
              {sortedData.map((row, index) => (
                <tr key={index}>
                  {columns.map((column => (
                    <td key={column.name} className="px-4 py-6 text-sm">{column.renderer ? column.renderer(row): column.selector(row)}</td>
                  )))}
                </tr>
              ))}
            </tbody>
          )}
        </table>
       { sortedData.length === 0 && children && (
        <div className="border-t border-gray-300 h-50 flex items-center justify-center">
          <div>
            {children}
          </div>
        </div>
       )}
      
    </div>
  
  )
}