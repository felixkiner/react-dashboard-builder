import React from 'react';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';
import { useDashboardStore } from '../store/useDashboardStore';
import StaticTextWidget from './StaticTextWidget';
import D3ChartWidget from './D3ChartWidget';
import DataTableWidget from './DataTableWidget';

const WidgetContainer = ({ widget }) => {
  const removeWidget = useDashboardStore(state => state.removeWidget);

  const renderWidget = () => {
    switch (widget.type) {
      case 'static-text':
        return <StaticTextWidget widget={widget} />;
      case 'd3-chart':
        return <D3ChartWidget widget={widget} />;
      case 'data-table':
        return <DataTableWidget widget={widget} />;
      default:
        return (
          <div className="h-full w-full bg-muted rounded-lg flex items-center justify-center">
            <span className="text-muted-foreground">Unknown widget type</span>
          </div>
        );
    }
  };

  return (
    <div className="relative h-full w-full group">
      {/* Delete button - only visible on hover */}
      <Button
        size="sm"
        variant="destructive"
        onClick={() => removeWidget(widget.i)}
        className="absolute -top-2 -right-2 h-6 w-6 p-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <X className="h-3 w-3" />
      </Button>
      
      {/* Widget content */}
      <div className="h-full w-full">
        {renderWidget()}
      </div>
    </div>
  );
};

export default WidgetContainer;
