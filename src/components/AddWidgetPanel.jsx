import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Type, BarChart3, Table } from 'lucide-react';
import { useDashboardStore } from '../store/useDashboardStore';

const AddWidgetPanel = () => {
  const addWidget = useDashboardStore(state => state.addWidget);
  const widgets = useDashboardStore(state => state.widgets);

  // Sample data for new widgets
  const sampleChartData = [
    { name: 'A', value: 100 },
    { name: 'B', value: 200 },
    { name: 'C', value: 150 },
    { name: 'D', value: 300 },
  ];

  const sampleTableData = [
    { id: 1, product: 'Widget A', sales: 120, revenue: 2400 },
    { id: 2, product: 'Widget B', sales: 85, revenue: 1700 },
    { id: 3, product: 'Widget C', sales: 200, revenue: 4000 },
  ];

  const findAvailablePosition = () => {
    // Simple algorithm to find an available position
    const maxY = Math.max(...widgets.map(w => w.y + w.h), 0);
    return { x: 0, y: maxY };
  };

  const handleAddWidget = (type) => {
    const position = findAvailablePosition();
    
    let newWidget = {
      type,
      ...position,
    };

    switch (type) {
      case 'static-text':
        newWidget = {
          ...newWidget,
          content: 'New text widget. Click the edit button to modify this content.',
          w: 4,
          h: 2,
        };
        break;
      case 'd3-chart':
        newWidget = {
          ...newWidget,
          data: sampleChartData,
          chartType: 'bar',
          w: 6,
          h: 4,
        };
        break;
      case 'data-table':
        newWidget = {
          ...newWidget,
          data: sampleTableData,
          w: 6,
          h: 4,
        };
        break;
    }

    addWidget(newWidget);
  };

  const widgetTypes = [
    {
      type: 'static-text',
      title: 'Text Widget',
      description: 'Add static text content',
      icon: Type,
    },
    {
      type: 'd3-chart',
      title: 'D3.js Chart',
      description: 'Interactive data visualization',
      icon: BarChart3,
    },
    {
      type: 'data-table',
      title: 'Data Table',
      description: 'Sortable data table',
      icon: Table,
    },
  ];

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Add Widgets</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {widgetTypes.map((widgetType) => {
            const Icon = widgetType.icon;
            return (
              <Button
                key={widgetType.type}
                variant="outline"
                onClick={() => handleAddWidget(widgetType.type)}
                className="h-auto p-4 flex flex-col items-center gap-2 hover:bg-muted/50 transition-colors"
              >
                <Icon className="h-8 w-8 text-primary" />
                <div className="text-center">
                  <div className="font-medium">{widgetType.title}</div>
                  <div className="text-xs text-muted-foreground">
                    {widgetType.description}
                  </div>
                </div>
              </Button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};

export default AddWidgetPanel;
