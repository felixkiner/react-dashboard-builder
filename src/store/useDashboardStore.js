import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Sample data for the widgets
const sampleChartData = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 600 },
  { name: 'Apr', value: 800 },
  { name: 'May', value: 500 },
  { name: 'Jun', value: 700 },
];

const sampleTableData = [
  { id: 1, name: 'John Doe', age: 28, department: 'Engineering' },
  { id: 2, name: 'Jane Smith', age: 32, department: 'Marketing' },
  { id: 3, name: 'Bob Johnson', age: 45, department: 'Sales' },
  { id: 4, name: 'Alice Brown', age: 29, department: 'Design' },
  { id: 5, name: 'Charlie Wilson', age: 35, department: 'Engineering' },
];

const initialWidgets = [
  {
    i: 'text-1',
    type: 'static-text',
    content: 'Welcome to the Mini Dashboard Builder! This is a static text widget that you can drag and resize.',
    x: 0,
    y: 0,
    w: 4,
    h: 2,
  },
  {
    i: 'chart-1',
    type: 'd3-chart',
    data: sampleChartData,
    chartType: 'bar',
    x: 4,
    y: 0,
    w: 6,
    h: 4,
  },
  {
    i: 'table-1',
    type: 'data-table',
    data: sampleTableData,
    x: 0,
    y: 2,
    w: 4,
    h: 4,
  },
];

export const useDashboardStore = create(
  persist(
    (set, get) => ({
      widgets: initialWidgets,
      layout: initialWidgets.map(widget => ({
        i: widget.i,
        x: widget.x,
        y: widget.y,
        w: widget.w,
        h: widget.h,
      })),
      
      // Update widget layout
      updateLayout: (newLayout) => {
        const { widgets } = get();
        const updatedWidgets = widgets.map(widget => {
          const layoutItem = newLayout.find(item => item.i === widget.i);
          if (layoutItem) {
            return {
              ...widget,
              x: layoutItem.x,
              y: layoutItem.y,
              w: layoutItem.w,
              h: layoutItem.h,
            };
          }
          return widget;
        });
        
        set({
          widgets: updatedWidgets,
          layout: newLayout,
        });
      },
      
      // Add a new widget
      addWidget: (widget) => {
        const { widgets, layout } = get();
        const newWidget = {
          ...widget,
          i: `${widget.type}-${Date.now()}`,
        };
        
        const newLayoutItem = {
          i: newWidget.i,
          x: newWidget.x,
          y: newWidget.y,
          w: newWidget.w,
          h: newWidget.h,
        };
        
        set({
          widgets: [...widgets, newWidget],
          layout: [...layout, newLayoutItem],
        });
      },
      
      // Remove a widget
      removeWidget: (widgetId) => {
        const { widgets, layout } = get();
        set({
          widgets: widgets.filter(widget => widget.i !== widgetId),
          layout: layout.filter(item => item.i !== widgetId),
        });
      },
      
      // Update widget content
      updateWidget: (widgetId, updates) => {
        const { widgets } = get();
        const updatedWidgets = widgets.map(widget =>
          widget.i === widgetId ? { ...widget, ...updates } : widget
        );
        set({ widgets: updatedWidgets });
      },
      
      // Switch chart type for D3 chart widgets
      switchChartType: (widgetId, newChartType) => {
        const { widgets } = get();
        const updatedWidgets = widgets.map(widget =>
          widget.i === widgetId && widget.type === 'd3-chart'
            ? { ...widget, chartType: newChartType }
            : widget
        );
        set({ widgets: updatedWidgets });
      },
    }),
    {
      name: 'dashboard-storage',
      partialize: (state) => ({
        widgets: state.widgets,
        layout: state.layout,
      }),
    }
  )
);
