import React from 'react';
import { Responsive, WidthProvider } from 'react-grid-layout';
import { useDashboardStore } from './store/useDashboardStore';
import WidgetContainer from './components/WidgetContainer';
import AddWidgetPanel from './components/AddWidgetPanel';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LayoutDashboard } from 'lucide-react';
import './App.css';

// Import react-grid-layout CSS
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';

const ResponsiveGridLayout = WidthProvider(Responsive);

function App() {
  const { widgets, layout, updateLayout } = useDashboardStore();

  const handleLayoutChange = (newLayout) => {
    updateLayout(newLayout);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2">
            <LayoutDashboard className="h-6 w-6 text-primary" />
            <h1 className="text-2xl font-bold">Mini Dashboard Builder</h1>
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            Drag, resize, and customize your widgets. Layout is automatically saved.
          </p>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6 space-y-6">
        {/* Add Widget Panel */}
        <AddWidgetPanel />

        {/* Dashboard Grid */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Dashboard</CardTitle>
          </CardHeader>
          <CardContent>
            {widgets.length === 0 ? (
              <div className="text-center py-12">
                <LayoutDashboard className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">No widgets yet</h3>
                <p className="text-muted-foreground">
                  Add your first widget using the panel above to get started.
                </p>
              </div>
            ) : (
              <ResponsiveGridLayout
                className="layout"
                layouts={{ lg: layout }}
                breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
                cols={{ lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 }}
                rowHeight={60}
                onLayoutChange={handleLayoutChange}
                isDraggable={true}
                isResizable={true}
                margin={[16, 16]}
                containerPadding={[0, 0]}
                useCSSTransforms={true}
                preventCollision={false}
                compactType="vertical"
              >
                {widgets.map((widget) => (
                  <div key={widget.i} className="widget-item">
                    <WidgetContainer widget={widget} />
                  </div>
                ))}
              </ResponsiveGridLayout>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default App;
