import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronUp, ChevronDown, ArrowUpDown } from 'lucide-react';

const DataTableWidget = ({ widget }) => {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  if (!widget.data || widget.data.length === 0) {
    return (
      <Card className="h-full w-full">
        <CardHeader>
          <CardTitle className="text-sm font-medium">Data Table</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-sm text-muted-foreground">No data available</div>
        </CardContent>
      </Card>
    );
  }

  const columns = Object.keys(widget.data[0]);

  const sortedData = React.useMemo(() => {
    if (!sortConfig.key) return widget.data;

    return [...widget.data].sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];

      if (aValue < bValue) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }, [widget.data, sortConfig]);

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const getSortIcon = (columnKey) => {
    if (sortConfig.key !== columnKey) {
      return <ArrowUpDown className="h-3 w-3" />;
    }
    return sortConfig.direction === 'asc' ? (
      <ChevronUp className="h-3 w-3" />
    ) : (
      <ChevronDown className="h-3 w-3" />
    );
  };

  return (
    <Card className="h-full w-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">Data Table</CardTitle>
      </CardHeader>
      <CardContent className="pt-0 h-[calc(100%-60px)]">
        <div className="overflow-auto h-full">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                {columns.map((column) => (
                  <th
                    key={column}
                    className="text-left p-2 font-medium text-muted-foreground"
                  >
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleSort(column)}
                      className="h-auto p-0 font-medium hover:bg-transparent"
                    >
                      <span className="capitalize">
                        {column.replace(/([A-Z])/g, ' $1').trim()}
                      </span>
                      <span className="ml-1">
                        {getSortIcon(column)}
                      </span>
                    </Button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sortedData.map((row, index) => (
                <tr
                  key={row.id || index}
                  className="border-b border-border/50 hover:bg-muted/50 transition-colors"
                >
                  {columns.map((column) => (
                    <td key={column} className="p-2">
                      {row[column]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
};

export default DataTableWidget;
